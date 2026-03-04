# Documentação Técnica

## Visão geral
Projeto em React + TypeScript, empacotado com Vite. Contém uma interface bancária (cartões, saldo, transações), integração de chat AI e um mini-jogo "Fortune".

## Estrutura do repositório (resumo)
- `src/` / arquivos raíz: componentes principais e configuração do app.
- `components/`: componentes da interface principal (ex.: `AIChat.tsx`, `BalanceCard.tsx`, `CreditCardView.tsx`, `FaceAuth.tsx`, `InvestmentsOverview.tsx`, `SecurityModal.tsx`, `TransactionList.tsx`).
- `fortune/`: versão do mini-jogo com componentes próprios (`JackpotOverlay.tsx`, `Reel.tsx`, `TigerMascot.tsx`, `WinParticles.tsx`).

## Componentes principais
- `AIChat.tsx`: componente de chat com integração a modelo AI.
- `BalanceCard.tsx`: mostra saldo e resumo de conta.
- `CreditCardView.tsx`: visualização de cartões.
- `FaceAuth.tsx`: fluxo de autenticação (demo).
- `InvestmentsOverview.tsx`: visão geral de investimentos.
- `TransactionList.tsx`: lista transações.

## Variáveis de ambiente
- `GEMINI_API_KEY` — chave de exemplo para integração com APIs de linguagem/modelo (opcional). Configure em `.env.local`.

## Scripts úteis (package.json)
- `npm run dev` — inicia servidor de desenvolvimento.
- `npm run build` — gera build para produção.
- `npm run preview` — serve o build localmente.

## Como desenvolver
1. Instale dependências: `npm install`.
2. Inicie o app: `npm run dev`.
3. Faça alterações em `components/` ou em `fortune/components/`.
4. Para mudanças de estilo, edite os arquivos CSS/SCSS correspondentes.

## Testes e Qualidade
- Adicione testes unitários com Jest/React Testing Library conforme necessário.
- Use `npm run build` para validar erros de compilação.

## Deploy
- Build: `npm run build`.
- Hospede o conteúdo da pasta `dist/` em um serviço estático (Netlify, Vercel, GitHub Pages, etc.).

## Observações para contribuições
- Mantenha componentes pequenos e reutilizáveis.
- Documente novas rotas e adicione entradas na documentação.
