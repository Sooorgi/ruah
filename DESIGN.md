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
- **Creme papel** (#F6EFE3) — fundo de leitura.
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
- Texto: Outfit 400/500, 16–17px, entrelinha 1.6, até 65 caracteres.
- Números de dia e referências bíblicas: Outfit com algarismos tabulares.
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
