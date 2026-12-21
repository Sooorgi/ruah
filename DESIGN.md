# Design System: Ruah — grupo de jovens da Paróquia Sant'Ana (Londrina, PR)

## 0. Dials
VARIANCE: 5 | MOTION: 4 | DENSITY: 4

Site de uso diário no celular, para adolescentes a partir de 14 anos. Calma e clareza valem mais que efeito.

## 1. Atmosfera
Caminho escolhido em 16/12: o minimalismo limpo do Cartaz com o clima do Vitral. Fundo claro (creme de papel), poucos detalhes, campos de cor chapada e linhas douradas finas como o chumbo de um vitral. Tom de voz: meio-termo, direto e acolhedor, sem gíria.

## 1b. Elemento-assinatura
**A janela do Sopro**: cada aba é um vidro de uma cor de ministério, com o desenho de uma janela de vitral em linha dourada fina por cima. Cada aba tem a sua janela: Livros (arco gótico, duas lancetas e quadrifólio), Plano (rosácea de 12 raios, os 12 meses), Oração (contas do terço em volta de uma cruz, treliça em losango), Grupo (arco redondo, três lancetas e trifólio). No celular a janela fica abaixo do botão de tema e à direita do texto, sem sobrepor.
Camada: cor e ilustração. Vem do símbolo do grupo (a pomba, que aparece sobre as seis faixas na tela Hoje) e do vitral como imagem da Igreja.
Aparece em: topo de cada aba, cor dos botões e marcações da aba, marcador da barra de navegação, lista de ministérios na aba Grupo.

## 2. Paleta e papéis
Paleta refeita em 16/12: as seis cores dos ministérios são tons de joia da mesma família (mesma força, leve puxada para o frio do marinho), cada uma com um tom claro para fundos.
- **Marinho Ruah** (#211650) — cor do grupo; campos cheios, navegação, títulos.
- **Creme papel** (#F6EFE3, cartões #FCF8F0) — fundo de leitura. Justificativa: lembra o papel de missal e das capas da Minha Biblioteca Católica, referência do grupo. Um fundo lilás foi testado em 18/12 e o Sorgi pediu para voltar ao creme.
- **Tinta** (#1C1838) — texto sobre creme (nunca #000).
- **Dourado** (#CCA459 no escuro, #AA7D2D sobre creme) — ornamentos, contas, foco. Único acento.
- Ministérios (cor · tom claro · cor do texto por cima):
  - Promoção humana: vermelho #9D352F · #FFE0DB · creme
  - Música: preto #22232E · #E3E6FF · creme
  - Intercessão: azul-claro #589AC7 · #D4ECFD · marinho (creme não tem contraste)
  - Pastoreio: verde #116E56 · #D2F0E4 · creme
  - Palavra: roxo #593888 · #EBE3FC · creme
  - Crescimento: rosa #A84E7C · #FBDFEB · creme
- Cor de cada aba: Hoje = verde (pastoreio), Livros = rosa (crescimento), Plano = roxo (palavra), Oração = azul-claro (intercessão, texto marinho), Grupo = vermelho (promoção humana), barra de navegação = preto (música).
- Tema claro e escuro: segue o aparelho. Escuro quase neutro (fundo #14131A, cartões #1D1C25) e topos das abas 28% mais apagados; botão temporário no canto para comparar (16/12). Decisão final pendente.

## 3. Tipografia
- Títulos: Fraunces (serifada moderna, peso 600), tracking levemente fechado, 28–44px.
- Texto: Source Sans 3 400/500, 17px, entrelinha 1.6, até 65 caracteres.
- Números de dia e referências bíblicas: Source Sans 3 (zero sem corte, números claros).
- Proibido: Inter, serifas genéricas (Times, Georgia) como display, Big Shoulders e outras letras condensadas de cartaz.

## 4. Componentes
- Botões: preenchidos em marinho, texto creme; `:active` com scale(0.98). Alvo mínimo 44px.
- Cartões: só quando agrupam uma ação (leitura do dia, terço de hoje). Borda fina dourada a 30%, sem sombra pesada.
- Listas longas (plano, orações): divisórias finas, sem cartões.
- Estado vazio: hábitos sem escolha mostram como escolher, não "nada aqui".
- Sem login, sem formulários de dados pessoais.

## 5. Layout
- Celular primeiro; barra de abas fixa embaixo (Hoje, Livros, Plano, Oração, Grupo).
- Conteúdo até 720px centralizado no computador; nada de rolagem horizontal.
- `min-height: 100dvh`, nunca `100vh`.

## 6. Movimento
- Só CSS. Transições de opacidade e transform, 200–300ms.
- Raios da conta atual giram devagar; desligado em `prefers-reduced-motion`.

## 7. Proibido
Emojis, Inter, #000, brilho neon, gradiente roxo, três cartões iguais em linha, textos de efeito ("Eleve", "Potencialize", "Desbloqueie", "Além disso", "Vale ressaltar"), dados inventados (depoimentos, números de membros), fotos de jovens sem autorização, capas ou ilustrações copiadas de editoras.

## 8. Imagens (16/12)
- Símbolo do grupo: uma pomba. O arquivo original ainda não existe; por ora usamos a pomba do cartaz (`imagens/cartaz-pomba-*`). Trocar quando o grupo tiver o arquivo.
- Capas reais dos 10 livros em `capas/*.webp` (300x440). Fontes: loja e páginas da Minha Biblioteca Católica (6 livros) e Livraria Martins Fontes Paulista (Todos os Caminhos, Caminho Sulco e Forja, Banquete do Cordeiro, Catecismo Maior).
- Três ilustrações geradas no ChatGPT, nas cores do grupo, em `imagens/`: vitral da pomba (opção Vitral e topo do protótipo), missal com seis fitas (opção Missal), cartaz da pomba sobre seis faixas (opção Cartaz).
- Protótipo: a tela Hoje abre com o vitral; as outras abas usam o vitral desfocado no fundo da faixa marinho.

## 9. Textos (17/12)
- Nome no site: "Ruah" (não "Sopro do Ruah"). Alternativa aceita: "Sopro do Espírito".
- Pouco texto: cada topo de aba tem só o título e no máximo uma frase curta. Nada de explicar o que o botão já diz. Sem gíria.

## 10. Vitral de fundo (17/12)
Cada aba tem um desenho em linha fina (gerado no ChatGPT, linha preta virou máscara transparente) quase da cor do fundo: Hoje=Pentecostes, Livros=Cordeiro, Plano=Chi-Rô, Oração=Eucaristia, Grupo=Pães e peixes. Arquivos `img/vitral-*.webp`, aplicados por CSS mask (`.vit`). No celular fica inteiro no fim da aba (Sorgi preferiu assim, testado o fixo); no computador fica fixo ao lado, atrás dos cartões. Pendentes: chaves de Pedro (Grupo) e correções no cordeiro e nos peixes.

## 11. Ajustes da auditoria antislop (18/12)
- Fonte do texto: Source Sans 3 (desenhada para leitura longa em tela, com números claros). Troca do Outfit, que está na lista de padrões. Testei a Atkinson Hyperlegible, mas o zero cortado em datas e telefone ficou estranho.
- Um raio só: 12px (`--r`) para cartões, folha do livro, faixas de ministério e campos. Totalmente redondo só em botões, etiquetas e controles segmentados. Capas de livro seguem o objeto real.
- Um material só: cartões separados por preenchimento branco, sem borda e sem sombra. Sombra só nas capas dos livros (objeto físico). Filetes só dentro de listas.
- Raios dourados só na pomba do cartaz e no halo da conta atual do terço. Saíram do anel do Plano.
- Títulos com `text-wrap:balance` (sem palavra órfã).
- Livros: 6 categorias, cada uma com a cor de um ministério (Doutrina=roxo, Escritura e História=vermelho, Oração=azul-claro, Meditação=verde, Testemunhos=rosa, Vidas=preto). A primeira capa de cada categoria é maior; só a primeira de todas leva "Comece por este". Edições de editoras comuns (Martins Fontes, Amazon); só História da Igreja, Padre Pio e Tesouro em Vaso de Barro são da Minha Biblioteca Católica.
- Itálico vermelho só em rubricas de verdade (passos do terço, "Na cruz"); ornamento sob o título só nas categorias de livros; raio único de canto (--r).
- Logo: palavra tipográfica "Sopro do / RU AH / Espírito" entre colchetes, em img/logo-ruah.svg, na aba Grupo; ícone do navegador em img/icone-*.png.
- Logo em destaque (dourado): faixa `.brandbar` no topo da aba Hoje, selo pequeno no cabeçalho das outras abas (celular) e no menu superior (computador). Vitrais mantidos.
- Faixas dos ministérios sem fita; ícones do menu: terço (Oração) e pessoas (Grupo).
- Tema: botão flutuante saiu; agora há "Aparência" (Automático, Claro, Escuro) no fim da aba Grupo.
- Desenhos de fundo no computador: somem em degradê perto do topo, para não empilhar com a janela da faixa.
- Pendente (imagens): ver /mnt/project-files/site-ruah/texturas/NOTAS-IMAGENS.md.
- Plano: os 365 dias são agrupados por mês (Janeiro a Dezembro, dias 1 a 365 em 2027) em seções que abrem e fecham; abre só o mês do dia atual. (18/12)

## 12. Missal (18/12, opção A aprofundada)
- Régua dupla dourada na base de cada faixa; fita marcadora na cor da aba nos cartões principais; moldura interna (filete duplo) em cartões, faixas de ministério e folha do livro; mistérios em romano vermelho; prateleira dourada sob as capas; ornamento (dois filetes e um ponto) sob os títulos de seção; legendas em itálico vermelho ("rubricas"); cantos de 4px; grão de papel bem fraco.
- Inicial decorada (Cinzel Decorative, vermelho) só nas orações longas (a partir de 350 caracteres: Credo, Salve Rainha, Vinde Espírito Santo). Nunca em textos curtos, no terço, em listas ou em avisos.
- Modo escuro: topo da aba Oração usa texto creme e filetes dourados (o marinho não tinha contraste); rubricas em salmão #E58A80.
