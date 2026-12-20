# Ruah

Site do Ruah, grupo de jovens da Paróquia Sant'Ana (Londrina, PR).
Endereço: https://sooorgi.github.io/ruah/

O site é uma página só (`index.html`), sem login e sem servidor. O progresso de cada jovem (dias lidos, hábitos) fica salvo só no celular dele.

## Como mudar o conteúdo

Tudo fica dentro do `index.html`, no bloco `<script>` do fim do arquivo. Dá para editar direto pelo GitHub (abra o arquivo e clique no lápis). Procure com Ctrl+F:

| Quero mudar | Procure por |
|---|---|
| Livros (título, autor, descrição, link) | `const BOOKS=` |
| Categorias dos livros | `const TRAILS=` (cada livro tem a capa em `capas/<c>.webp`) |
| Endereço da planilha do progresso | `const API=` (veja planilha/LEIA-ME-PLANILHA.md) |
| Orações | `const PRAYERS=` |
| Jaculatórias | `const JAC=` |
| Hábitos | `const HABITS=` |
| Data de início do grupo no plano | `const GROUP_START=` |
| Dia e horário dos encontros | `Sextas, às 20h` |
| Ministérios (apelido e Instagram) | `const MIN=` |

As capas dos livros ficam em `capas/` (300×440 px, formato .webp). A ordem delas está em `const CAPA=`.

O plano de leitura está no `index.html` como uma linha longa (`const PLAN=`). A tabela original, para conferir, está em `conteudo/plano-biblia-catecismo.csv`.

Cuidado ao editar: mantenha as aspas e vírgulas no lugar. Se o site ficar em branco depois de uma mudança, desfaça a última edição pelo histórico do arquivo.

## Visual

As regras de cor, letra e texto estão em `DESIGN.md`. Cada aba usa a cor de um ministério.

## Publicação

O GitHub Pages publica o site sozinho a cada mudança na branch `main` (leva um ou dois minutos).
