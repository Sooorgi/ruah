/**
 * Ruah — salva o progresso do site numa planilha Google.
 *
 * Como instalar: veja o arquivo LEIA-ME-PLANILHA.md.
 * A aba "Progresso" é criada sozinha na primeira vez.
 *
 * Colunas:
 *  A Usuário        — o @ que a pessoa escolheu
 *  B Progresso      — leituras, hábitos e marcações (texto do site, não mexer)
 *  C Atualizado em
 *  D Criado em
 *  E, F, G          — sal, senha e sessões (até 3 aparelhos), guardados só como código embaralhado (hash).
 *                     A senha de verdade nunca fica na planilha.
 *
 * Esqueceu a senha? Apague as células E, F e G da linha da pessoa.
 * No próximo "Entrar", a senha que ela digitar vira a senha nova.
 */

const ABA = 'Progresso';
const CAB = ['Usuário', 'Progresso', 'Atualizado em', 'Criado em', 'Sal', 'Senha', 'Sessão'];
const MAX_DADOS = 45000;           // limite de texto de uma célula é 50 mil
const TENTATIVAS = 6;              // senhas erradas antes de bloquear
const BLOQUEIO_SEG = 15 * 60;      // bloqueio de 15 minutos

function doPost(e) {
  let r;
  try {
    const q = JSON.parse(e.postData.contents);
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try { r = acao_(q); } finally { lock.releaseLock(); }
  } catch (err) {
    r = { ok: false, erro: 'falha' };
  }
  return ContentService.createTextOutput(JSON.stringify(r)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput('Ruah: tudo certo por aqui.');
}

function acao_(q) {
  const u = String(q.usuario || '').trim().toLowerCase().replace(/^@/, '');
  if (!/^[a-z0-9._]{3,24}$/.test(u)) return { ok: false, erro: 'usuario' };
  const sh = aba_();
  const linha = acha_(sh, u);

  if (q.acao === 'cadastrar') {
    if (linha) return { ok: false, erro: 'existe' };
    if (!senhaOk_(q.senha)) return { ok: false, erro: 'senha' };
    const sal = aleatorio_();
    const tok = aleatorio_();
    const agora = new Date();
    sh.appendRow([u, '', '', agora, sal, hash_(sal, q.senha), hash_(sal, tok)]);
    return { ok: true, usuario: u, token: tok, dados: null, em: 0 };
  }

  if (q.acao === 'entrar') {
    if (!linha) return { ok: false, erro: 'naoexiste' };
    const c = CacheService.getScriptCache();
    const chave = 'f_' + u;
    const falhas = Number(c.get(chave) || 0);
    if (falhas >= TENTATIVAS) return { ok: false, erro: 'bloqueado' };
    const v = sh.getRange(linha, 1, 1, 7).getValues()[0];
    let sal = v[4];
    if (!v[5]) {                     // senha apagada pela coordenação: define a nova
      if (!senhaOk_(q.senha)) return { ok: false, erro: 'senha' };
      sal = aleatorio_();
      v[6] = '';
      sh.getRange(linha, 5, 1, 2).setValues([[sal, hash_(sal, q.senha)]]);
    } else if (hash_(sal, q.senha) !== v[5]) {
      c.put(chave, String(falhas + 1), BLOQUEIO_SEG);
      return { ok: false, erro: 'senhaerrada' };
    }
    c.remove(chave);
    const tok = aleatorio_();
    const sess = String(v[6] || '').split(' ').filter(Boolean).slice(-2);   // até 3 aparelhos
    sh.getRange(linha, 7).setValue(sess.concat(hash_(sal, tok)).join(' '));
    return { ok: true, usuario: u, token: tok, dados: v[1] ? JSON.parse(v[1]) : null, em: emMs_(v[2]) };
  }

  // daqui pra baixo precisa estar logado
  if (!linha) return { ok: false, erro: 'sessao' };
  const v = sh.getRange(linha, 1, 1, 7).getValues()[0];
  if (!q.token || !String(v[6]).split(' ').includes(hash_(v[4], q.token))) return { ok: false, erro: 'sessao' };

  if (q.acao === 'ler') {
    return { ok: true, dados: v[1] ? JSON.parse(v[1]) : null, em: emMs_(v[2]) };
  }

  if (q.acao === 'salvar') {
    const txt = JSON.stringify(q.dados || {});
    if (txt.length > MAX_DADOS) return { ok: false, erro: 'grande' };
    const em = Number(q.em) || Date.now();
    if (em < emMs_(v[2])) return { ok: true, ignorado: true, em: emMs_(v[2]) }; // a planilha já tem algo mais novo
    sh.getRange(linha, 2, 1, 2).setValues([[txt, new Date(em)]]);
    return { ok: true, em: em };
  }

  return { ok: false, erro: 'acao' };
}

function aba_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(ABA);
  if (!sh) {
    sh = ss.insertSheet(ABA);
    sh.appendRow(CAB);
    sh.setFrozenRows(1);
    sh.getRange('1:1').setFontWeight('bold');
    sh.getRange('A:A').setNumberFormat('@');
    sh.hideColumns(5, 3);
    sh.setColumnWidth(2, 260);
  }
  return sh;
}

function acha_(sh, u) {
  const n = sh.getLastRow();
  if (n < 2) return 0;
  const f = sh.getRange(2, 1, n - 1, 1).createTextFinder(u).matchEntireCell(true).findNext();
  return f ? f.getRow() : 0;
}

function senhaOk_(s) { return typeof s === 'string' && s.length >= 6 && s.length <= 64; }

function emMs_(d) { return d instanceof Date ? d.getTime() : (d ? new Date(d).getTime() || 0 : 0); }

function aleatorio_() { return Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''); }

function hash_(sal, txt) {
  let h = sal + '|' + txt;
  for (let i = 0; i < 300; i++) {
    const b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, h, Utilities.Charset.UTF_8);
    h = Utilities.base64Encode(b);
  }
  return h;
}
