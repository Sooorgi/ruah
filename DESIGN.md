# Design do site Ruah

Site do grupo de jovens Ruah (Paróquia Sant'Ana, Londrina, PR). Uso diário, quase sempre no celular, por adolescentes a partir de 14 anos. Calma e clareza valem mais que efeito. Este arquivo descreve o site **como está hoje**; quem mexer deve conferir aqui antes e atualizar depois.

Estado em 21/12/2026. Arquivo único `index.html` (CSS e JS dentro), mais `img/`, `capas/`, `conteudo/` e `planilha/`. Hospedado no GitHub Pages; tudo vai direto na `main`.

---

## 1. Ideia central

Estética de **missal com vitrais**: papel creme, tinta marinho, ornamentos em linha dourada fina como o chumbo de um vitral, e seis cores de joia, uma por ministério. O símbolo é a **logo Ruah dourada** ("Sopro do / RU AH / Espírito" entre colchetes) e a **janela de vitral** que cada aba tem em linha dourada.

Tom de voz: direto e acolhedor, sem gíria, pouco texto. Cada topo de aba tem só o título e no máximo uma frase curta. O nome no site é "Ruah" (ou "Sopro do Espírito"), nunca "Sopro do Ruah".

## 2. Paleta

| Papel | Valor |
|---|---|
| Marinho Ruah (navy) | `#211650` |
| Creme papel (fundo) | `#F6EFE3` (escuro: `#14131A`) |
| Cartão (paper) | `#FCF8F0` (escuro: `#1D1C25`) |
| Tinta (texto) | `#1C1838` (escuro: `#EFE7D6`), nunca `#000` |
| Texto suave | `#5C566E` (escuro: `#B3AFBD`) |
| Dourado | `#CCA459` em linhas e ornamentos sobre cor escura; `#8A6320` para texto e traço sobre creme (4,7:1). Único acento |
| Dourado claro (logo) | `#EBD3A0` (`--goldb`): logo nas faixas coloridas, passa de 3:1 em todas (rosa 3,6:1, verde 4,2:1) |
| Linha | marinho a 13% |

**Ministérios** (cor, texto por cima):
- Promoção humana: vermelho `#9D352F`, creme
- Música: preto `#22232E`, creme
- Intercessão: azul-claro `#589AC7`, **marinho** (creme não tem contraste)
- Pastoreio: verde `#116E56`, creme
- Palavra: roxo `#593888`, creme
- Crescimento: rosa `#A84E7C`, creme

**Cor de cada aba**: Hoje = verde, Livros = rosa, Plano = roxo, Oração = azul-claro, **Música = preto**, Grupo = vermelho. A barra de navegação também é preta (`--blk`), por isso o marcador da aba Música na barra é dourado, não preto. A variável `--tab` de cada seção carrega a cor; `--on` o texto por cima.

**Tema**: segue o aparelho (`color-scheme: light dark`). Há "Aparência" (Automático, Claro, Escuro) no fim da aba Grupo. No escuro, as faixas ficam 28% mais apagadas.

## 3. Tipografia

- **Títulos**: Fraunces, peso 600, entrelinha 1,08, tracking −0,015em, `text-wrap: balance`. H1 `clamp(34px, 8.5vw, 52px)`; H2 `clamp(22px, 5vw, 27px)`; H3 19px.
- **Texto**: Source Sans 3, 17px, entrelinha 1,6, `text-wrap: pretty`, linhas até uns 65 caracteres.
- **Inicial decorada** (Cinzel Decorative, vermelho): só em orações com 350 caracteres ou mais (Credo, Salve Rainha, Vinde Espírito Santo).
- **Rubricas** (itálico vermelho): só passos reais do terço ("Na cruz"). Escuro: salmão `#E58A80`.
- Proibido: Inter, Times/Georgia como display, fontes condensadas de cartaz (Big Shoulders).

## 4. Logo

`img/logo-ruah.svg`, desenhada em traço único (`currentColor`). No site ela **nunca é um `<img>`**: é uma máscara CSS (`mask: url(img/logo-ruah.svg)`) pintada de `--goldb` (dourado claro, por contraste), o que permite trocar a cor. Tem proporção 242:312.

Onde aparece:
- **Hoje** e **Grupo**: grande, à esquerda da faixa (112px no celular, 128px no computador).
- **Livros, Plano, Oração**: selo de 64px acima do título (no celular). Na Oração, fica marinho no tema claro (o azul-claro não dá contraste com dourado) e dourado claro no escuro.
- **Computador (≥1024px)**: no menu superior, 34×44px, à esquerda. Os selos das faixas somem, menos Hoje e Grupo.
- Ícones do navegador: `img/icone-32.png`, `img/icone-180.png`; imagem de compartilhamento `img/compartilhar.jpg`.

Nas abas Hoje e Grupo o `<h1>` "Ruah" existe só para leitores de tela.

## 5. Faixas por aba (o elemento-assinatura)

Todas as abas abrem com uma **faixa** (`.band`) na cor da aba, com:
1. logo (selo ou grande);
2. título e frase curta, à esquerda;
3. **janela de vitral** em linha dourada (`.lead`, SVG de viewBox 200×260) à direita, **encostada no chão da faixa** (no celular `bottom:0`, 132px de largura; no computador, à direita e cortada pelo topo, apoiada no chão);
4. **régua dupla dourada** na base.

Janelas: Música = arco com rosácea em cima e quatro tubos de órgão embaixo; Hoje = arco com três chamas (Pentecostes); Livros = arco gótico, duas lancetas e quadrifólio; Plano = rosácea de 12 raios; Oração = contas do terço em volta de uma cruz sobre treliça em losango; Grupo = arco redondo com três círculos e cruz (trifólio).

Altura mínima da faixa no celular: 196px + área segura. Hoje e Grupo têm 30px de respiro embaixo. Na faixa de Hoje, no computador, entram também o resumo do dia e os botões ("Ler o dia", "Rezar o terço") em creme.

Regra: a linha do vitral vai até o fim da faixa, a logo nunca se sobrepõe ao texto, e o botão "Entrar" (fixo no canto superior direito) não cobre nada importante.

## 6. Vitrais de fundo (`.vit`)

Desenhos em linha fina, quase da cor do fundo, aplicados por máscara CSS (`img/vitral-*.webp`): Hoje = Pentecostes, Livros = Cordeiro, Plano = Chi-Rô, Oração = Cálice e hóstia, Grupo = Pães e peixes (e as chaves de Pedro), Música = órgão com rosácea, lira e neumas (`img/vitral-musica.webp`, 660×990).
- **Celular**: o desenho fica inteiro **no fim da aba**. Decisão final do Sorgi: não voltar ao fixo.
- **Computador**: fixo ao lado, atrás dos cartões, começando logo abaixo da faixa e sumindo em degradê perto do topo.
- Na aba Hoje não há decoração dentro da faixa além da janela; a pomba do cartaz saiu da página inicial (21/12).

## 7. Componentes

- **Botões**: `.btn` preenchido; `.btn.gold`; `.btn.ghost`; `.lnk` (sublinhado dourado). Alvo mínimo 44px; `:active` com `scale(.98)`.
- **Controle segmentado** (`.seg`): faixa cinza com a opção ativa em creme. Usado em Oração (Terço, Orações, Jaculatórias, Hábitos), Livros (Livros, Clube de livros, Canais e sites) e Aparência.
- **Cartões** (`.card`): fundo `--paper`, raio 12px, sem sombra; moldura interna dupla dourada nos cartões principais; **fita marcadora** na cor da aba no canto superior direito do cartão de leitura.
- **Categorias de livros** (`.trail`): título com **fita ao lado** (grade `auto 1fr`, nunca em cima do texto), ornamento (dois filetes e um ponto), descrição e **prateleira** horizontal de capas com filete duplo dourado embaixo. A primeira capa de cada categoria é maior. Cores: Doutrina e Liturgia = roxo, Escritura e História = vermelho, Oração = azul-claro, Meditação = verde, Testemunhos = rosa, Vidas = preto.
- **Clube de livros** (`.srcs`): cartões com nome em Fraunces, uma linha de texto e um link; uma coluna no celular, duas no computador. **Canais e sites**: lista com divisórias finas (sem cartões), no computador em linha: nome, descrição e link. O título fica acima, não ao lado.
- **Plano**: anel de progresso (124px) com título e botão "Ir para o dia N" ao lado; abaixo, controle de duas opções "No meu ritmo" e "Com o grupo" e uma linha suave ("No grupo, o dia 1 é 1º/1/2027"). Os 365 dias ficam em 12 meses que abrem e fecham; abre o mês atual.
- **Ministérios**: seis faixas de cor, cada uma com nome e @ do Instagram, moldura interna fina, sem fita.
- **Música** (`#v-musica`): cartão de destaque escuro com filete dourado duplo ("Spotify do grupo", botão dourado "Ouvir no Spotify" para o perfil do grupo; sem link mostra "Em breve") e, abaixo, a lista de playlists dos encontros (mais novas primeiro, sem ano no fim), com divisórias, sem cartões. Cada linha: quadrado de 72px à esquerda (`capa` se houver; senão preto com os dois últimos dígitos do ano em Fraunces dourado, ou uma nota dourada), título em Fraunces, "Playlist de encontro", etiqueta preta com o ano e, à direita, botão redondo preto com play dourado e aro dourado. Os dados vêm de `conteudo/musicas.json` e se edita seguindo `conteudo/LEIA-ME-MUSICAS.md`. O código ainda aceita as chaves antigas `tipos` e `musicas`, mas a tela mostra só `playlists`.
- **Mistérios do terço**: numeração romana vermelha.

Raios: 12px (`--r`) nos cartões; botões, etiquetas e controles segmentados usam cantos quase retos de 3px (estilo de missal); capas de livro 2–3px.

## 8. Layout e comportamento

- **Celular primeiro** (390px é a referência). Barra de abas fixa embaixo (Hoje, Livros, Plano, Oração, Música, Grupo — seis colunas iguais), com marcador na cor da aba ativa. Rolagem horizontal só nas prateleiras de livros.
- **≥760px**: prateleiras quebram linha, faixas ganham respiro, listas viram grades.
- **≥1024px**: a barra de abas vai para o **topo** com a logo à esquerda; conteúdo até 1120px; Hoje em duas colunas (leitura e hábitos à esquerda, terço à direita).
- `min-height: 100dvh`; nunca `100vh`. Áreas seguras (`env(safe-area-inset-*)`) respeitadas no topo e embaixo.
- Progresso salvo no aparelho (`localStorage`, chave `ruah.v1`). Conta opcional (@usuário e senha) grava numa planilha Google pelo Apps Script em `planilha/`.
- Plano coletivo começa em **1º/1/2027**; cada pessoa pode seguir no próprio ritmo.
- Movimento só em CSS, 200–300ms, em opacidade e transform; desligado com `prefers-reduced-motion`.

## 9. Conteúdo

- **Livros**: 6 categorias, 15 livros, capas em `capas/*.webp` (300×440). Links: Martins Fontes e Amazon na maioria; Minha Biblioteca Católica só quando o livro só existe lá (História da Igreja, Padre Pio, Tesouro em Vaso de Barro). A capa do Hora Santa é tipográfica feita por nós.
- **Clube de livros**: Minha Biblioteca Católica e Clube Católico. Sem preço no site: eles mudam com promoções; o texto manda ver o valor no site.
- **Canais e sites**: Padre Paulo Ricardo (@padrepauloricardo), Frei Gilson (@FreiGilsonSomdoMonteOFICIAL), Canção Nova (@cancaonova), Professor Felipe Aquino (@editoracleofas, da Editora Cleofás), Lucca Almeida (@luccaqui_, a confirmar). Links e descrições tirados das páginas oficiais no YouTube em 21/12/2026.
- **Orações e hábitos**: `conteudo/oracoes-e-habitos.md`, níveis Semente, Raiz e Fruto. Plano de 365 dias em `conteudo/plano-biblia-catecismo.json/.csv`.
- Terços: Santo Terço e Terço do Amor (Consolata Betrone).

## 10. Checklist antes de publicar

Validar em **390px** e **1280px**, olhando como usuário:
1. Faixa de cada aba: logo, título e vitral sem sobreposição; vitral toca a régua de baixo.
2. Livros: fita ao lado do título (inclusive títulos longos em duas linhas); os três atalhos funcionam.
3. Plano: anel, botão e controle de duas opções alinhados e sem sobras.
4. Hoje, Grupo e Oração: nada cortado atrás da barra de abas.
5. Modo escuro nas abas Oração e Plano.

## 11. Proibido (não repetir)

Emojis; `#000`; brilho neon; gradiente roxo; três cartões idênticos em fileira; textos de efeito ("Eleve", "Potencialize", "Além disso"); dados inventados (depoimentos, números de membros); fotos de jovens sem autorização; capas ou arte copiadas de editoras ou da Minha Biblioteca Católica; **pomba dentro de janela de vitral na aba Hoje** (testado, Sorgi preferiu sem); **voltar o vitral fixo no celular**; tema flutuante; fita nos ministérios; ornamento sob títulos fora das categorias de livros; raios de canto fora dos dois padrões acima; sombras (só nas capas dos livros).

## 12. Histórico resumido das decisões

- 16/12: base marinho + seis cores dos ministérios; fundo claro; estética "Missal" (opção A) escolhida em 18/12.
- 17/12: no ar no GitHub Pages; vitrais de fundo; planilha de progresso.
- 18/12: auditoria antislop (fonte Source Sans 3, raio único, creme de volta, plano por meses).
- 20/12: 6 categorias e 15 livros; logo recriada em SVG.
- 21/12: logo dourada em destaque nas faixas; pomba removida da página inicial; faixa de Hoje igual às outras; Grupo reorganizado; Livros ganhou Clube de livros e Canais e sites com atalhos; correção de posicionamento nas categorias, Clube/Canais e Plano.

---

## Ajustes de 23/12/2026
- **Botões** (`.btn`): retângulo de canto quase reto com filete interno fino (3px de cor + 1px de linha dourada, a mesma ideia do filete duplo dos cartões), rótulo em Fraunces 600. Variáveis `--bb` (fundo) e `--bl` (linha). Dourado e creme invertem a linha para marinho.
- **Vitral de fundo** (`img/vitral-*.webp`): redesenhados a 2x com suavização do traço (sem serrilhado); no computador começam logo abaixo da faixa (variável `--bh` calculada em `setBH()`), com esmaecimento em cima e embaixo, em vez de ficar escondidos atrás da faixa.
- **Janela da faixa** (`.band .lead`) no computador: apoia na base da faixa, inteira, sem cortar o arco.
- **Card "Ruah no Spotify"**: chamada "Conta oficial", título, frase, botão dourado "Abrir no Spotify" e um arco dourado com play no canto.
- **Música**: sem subtítulo; o quadrado mostra o ano inteiro.
- **Data da faixa (Hoje)**: Fraunces 20px (24px no computador), com a primeira letra em Cinzel Decorative dourado claro, maior que o resto.
- **Leitura**: o dia mostrado em Hoje fica fixo durante o dia (`S.cd`), então desmarcar não volta um dia; o Plano mostra "N de 4 feitos" nos dias com leitura parcial; o site recarrega sozinho quando a data muda com o app aberto.
- **Vitral da Música** (`img/vitral-musica.webp`): refeito no ChatGPT em 23/12 (arco duplo, rosácea com lira, órgão e notas), traço limpo e contínuo; alfa extraído do desenho em preto sobre branco. Proporção `--vr:0.660`.
- **Textos para novatos (24/12):** Hoje avisa que o grupo começa em 1º de janeiro enquanto nada foi lido; a linha sob "No meu ritmo / Com o grupo" muda conforme a opção; Hábitos tem "Do grupo" no lugar de "Obrigatórios" e cada nível mostra sua legenda; "Catecismo (§ = parágrafo)", Mortificação e Ângelus ganharam meia frase de explicação.
