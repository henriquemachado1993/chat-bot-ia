# Chat Bot IA

Sistema completo de chatbot com inteligência artificial, composto por frontend em Next.js e backend em ASP.NET Core 10, suportando múltiplos providers de IA.

## Estrutura do projeto

```
chat-bot-ia/
├── frontend/          # Frontend Next.js
│   └── README.md     # Documentação do frontend
├── backend/          # Backend ASP.NET Core
│   └── README.md     # Documentação do backend
└── README.md         # Este arquivo
```

## Como começar

Para configurar e executar o projeto completo, você precisará configurar tanto o frontend quanto o backend. Siga as instruções específicas de cada parte:

### Frontend

Consulte o [README do frontend](frontend/README.md) para:
- Instalação e configuração
- Scripts de instalação automática (install.sh ou install.bat)
- Execução em desenvolvimento
- Tecnologias utilizadas
- Estrutura do projeto

### Backend

Consulte o [README do backend](backend/README.md) para:
- Requisitos e instalação
- Como executar a API
- Configuração de providers
- Endpoints disponíveis
- Documentação da API

## Pré-requisitos gerais

- **Node.js 18+** (para o frontend)
- **.NET 10 SDK** (para o backend)
- **npm ou yarn** (para o frontend)
- Credenciais de um provider de IA (OpenAI, Azure OpenAI ou Ollama local)

## Fluxo de instalação recomendado

1. **Configure o backend primeiro**:
   ```bash
   cd backend/ChatBotApi/ChatBotApi
   dotnet restore
   dotnet run
   ```
   O backend estará disponível em `http://localhost:5000`

2. **Configure o frontend**:
   ```bash
   cd frontend
   # Linux/Mac
   bash install.sh
   # Windows
   install.bat
   ```

3. **Execute o frontend**:
   ```bash
   npm run dev
   ```
   O frontend estará disponível em `http://localhost:3000`

4. **Configure um provider de IA** através da interface do frontend ou diretamente na API do backend

## Providers suportados

### OpenAI
- Requer API Key
- Modelos: GPT-4, GPT-3.5, GPT-4o, etc.

### Azure OpenAI
- Requer API Key e Endpoint do recurso Azure
- Modelos: Dependem do deployment configurado

### Ollama (Local)
- Requer Ollama instalado e rodando localmente
- Modelos: phi3, llama3, mistral, gemma, etc.

## Documentação

- [Frontend README](frontend/README.md) - Documentação completa do frontend
- [Backend README](backend/README.md) - Documentação completa do backend

Para documentação técnica detalhada, arquitetura e guias de desenvolvimento, consulte as pastas `docs/` em cada módulo.

## Tecnologias utilizadas

### Frontend
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- react-markdown

### Backend
- ASP.NET Core 10
- Microsoft.Extensions.AI
- Semantic Kernel
- Scalar (documentação da API)
