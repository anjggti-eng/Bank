# Planejamento do MVP e Arquitetura Técnica - TI Bank

Este documento descreve o plano para transformar o protótipo atual em um MVP funcional de Banco Digital, com uma arquitetura preparada para escalabilidade.

## 1. Arquitetura Técnica (Frontend First -> Full Stack)

Como estamos iniciando com o Frontend, adotaremos uma arquitetura de **"Backend-for-Frontend" (BFF) simulada** inicialmente, que permitirá migrar facilmente para um backend real (Java/Node) no futuro.

### Estrutura Proposta
- **Frontend**: React + Vite + TypeScript
- **Estilização**: Tailwind CSS (Design System próprio)
- **State Management**: Zustand (para gerenciar estado global de conta e sessão)
- **Router**: React Router DOM (para navegação entre módulos)
- **Service Layer**: Camada de abstração que hoje consome Mocks, mas amanhã consumirá API REST/GraphQL.

### Diagrama de Camadas
1. **View Layer**: Componentes React (Páginas e Widgets).
2. **State Layer**: Stores do Zustand (UserStore, CartStore, AuthStore).
3. **Service Layer**: `api/transfers.ts`, `api/cards.ts` (Funções assíncronas).
4. **Data Mock/Real**: Dados estáticos `constants.tsx` ou chamadas `fetch`.

## 2. Escopo do MVP (O Mínimo Obrigatório - Fase 1)

Baseado no checklist, focaremos nestes entregáveis imediatos:

### 2.1. Onboarding e Segurança (Crítico)
- [ ] **Login Screen**: Tela de login com validação de campos.
- [ ] **Simulação de 2FA**: Modal pedindo código após login.
- [ ] **Sessão Bloqueada**: Redirecionar para login se não autenticado.

### 2.2. Core Bancário (Conta e Pix)
- [ ] **Saldo e Extrato**: Visualização detalhada do histórico (já iniciado).
- [ ] **Fluxo PIX Completo**:
    - Tela de input de chave (CPF/Email/Aleatória).
    - Tela de confirmação com dados do recebedor.
    - Tela de comprovante e desconto do saldo em tempo real (no estado local).
- [ ] **Botão de Pânico (Segurança)**: Funcionalidade de "congelar" o app.

### 2.3. Cartões
- [ ] **Gestão Simples**: Bloquear/Desbloquear cartão (já iniciado).
- [ ] **Solicitar Cartão Virtual**: Botão gera um novo número na hora.

## 3. Roadmap de Desenvolvimento (Próximas Semanas)

### Semana 1: Estruturação e Core Flow
- Configurar React Router.
- Criar Stores (Zustand) para remover o estado local do `App.tsx`.
- Implementar fluxo de Login + 2FA Mock.

### Semana 2: Pagamentos e Pix
- Criar fluxo de telas: Home -> Área Pix -> Inserir Chave -> Confirmar -> Sucesso.
- Atualizar extrato automaticamente após transação.

### Semana 3: Cartões e Polimento
- Implementar lógica de cartão virtual.
- Melhorar UI/UX (animações, loading states).
- Preparar integração com API Real.

## 4. Custos Aproximados (Estimativa Cloud - AWS/GCP)

Para o Backend futuro (Cloud Native):
- **Computação (Serverless/Containers)**: ~R$ 150-300/mês (inicial).
- **Banco de Dados (Managed SQL)**: ~R$ 200/mês.
- **Cache (Redis)**: ~R$ 100/mês.
- **Domínio/DNS/WAF**: ~R$ 100/mês.
- **Total Estimado (Infra)**: ~R$ 600 - R$ 1000/mês para rodar o MVP em produção com alta disponibilidade básica.

---

**Próximo passo sugerido:** Instalar dependências, configurar o Router e criar a Home separada do Login.
