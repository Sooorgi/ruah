# Planilha do progresso (Ruah)

O site guarda as leituras e os hábitos de cada jovem numa planilha Google da coordenação. Cada pessoa entra com um usuário (como um @) e uma senha. A planilha guarda só o @ e o progresso. A senha fica embaralhada (hash), ninguém consegue lê-la, nem a coordenação.

## Ligar a planilha (uma vez só, uns 5 minutos)

1. Abra **sheets.new** com a conta Google do grupo (ou a sua) e dê o nome **Ruah – Progresso**.
2. No menu, vá em **Extensões > Apps Script**.
3. Apague o que estiver escrito, cole todo o conteúdo do arquivo **Codigo.gs** e clique no disquete para salvar.
4. Clique em **Implantar > Nova implantação**. Na engrenagem ao lado de "Selecionar tipo", escolha **App da Web**.
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
5. Clique em **Implantar** e depois em **Autorizar acesso**. Escolha a conta. O Google vai mostrar um aviso de "app não verificado", que é normal para scripts próprios: clique em **Avançado > Acessar Ruah (não seguro) > Permitir**.
6. Copie o **URL do app da Web** (termina em `/exec`) e coloque no site (arquivo `index.html`, procure por `const API=`), ou mande para o Claude.

A aba **Progresso** aparece sozinha quando a primeira pessoa criar conta.

## No dia a dia

- **Não compartilhe a planilha** com os jovens. Deixe só com quem coordena.
- **Esqueceu a senha:** ache a linha do @ da pessoa, mostre as colunas escondidas E, F e G (clique com o botão direito no cabeçalho) e apague essas três células. Na próxima vez que ela tocar em "Entrar", a senha que digitar vira a nova.
- **Apagar uma conta:** apague a linha inteira.
- Não edite a coluna **Progresso** à mão.
- Se mudar o Codigo.gs depois, use **Implantar > Gerenciar implantações > editar (lápis) > Nova versão**, assim o URL continua o mesmo.

## Segurança

- Seis senhas erradas seguidas bloqueiam aquele @ por 15 minutos.
- Cada conta pode ficar aberta em até 3 aparelhos ao mesmo tempo.
- Sem a planilha ligada, o site continua salvando só no celular, como antes.
