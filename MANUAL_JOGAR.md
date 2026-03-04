# Manual de Jogo — "Fortune"

## Objetivo
O objetivo do mini-jogo "Fortune" é girar os rolos e alinhar símbolos para ganhar pontos/valores virtuais. É um jogo de demonstração embutido nesta aplicação.

## Como Acessar
1. Execute a aplicação localmente (`npm run dev`).
2. Abra o navegador em `http://localhost:5173`.
3. No menu da aplicação, clique em **Fortune** ou acesse a rota `/fortune`.

## Controles
- Botão "Girar" (Spin): inicia a rotação dos rolos.
- Botões de aposta/valor: selecione o valor da aposta antes de girar (se houver).

## Regras Básicas
- Cada giro consome uma aposta/creditos virtuais.
- Combinações de símbolos nas linhas ativas geram prêmios conforme a tabela mostrada na interface.
- Algumas combinações podem ativar bônus visuais ou rodadas extras (dependendo da implementação).

## Pontuação e Pagamentos
- A tabela de pagamentos (paytable) aparece na tela do jogo.
- Prêmios são distribuídos com base na combinação e na aposta selecionada.

## Dicas
- Comece com apostas pequenas para entender a mecânica.
- Observe padrões visuais e efeitos sonoros que indicam combinações especiais.

## Solução de Problemas
- Se o jogo não carregar: verifique o console do navegador e confirme que o servidor de desenvolvimento está rodando.
- Áudio não reproduz: verifique permissões do navegador.

## Observações
Este é um mini-jogo de demonstração dentro do projeto; não envolve transações financeiras reais.
