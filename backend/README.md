# ChatBot API - Backend

Backend ASP.NET Core 10 para o chatbot com suporte a múltiplos providers de IA (OpenAI, Azure OpenAI e Ollama).

## O que é este projeto

Este é o backend de uma API REST que fornece serviços de chat com inteligência artificial. A API gerencia a comunicação com diferentes providers de IA, processa mensagens, mantém histórico de conversas e fornece streaming de respostas em tempo real.

## Funcionalidades principais

- **API REST completa**: Endpoints para chat, configuração e gerenciamento de histórico
- **Streaming de respostas**: Respostas em tempo real via Server-Sent Events (SSE)
- **Múltiplos providers de IA**: Suporte para OpenAI, Azure OpenAI e Ollama (modelos locais)
- **Gerenciamento de histórico**: Persistência e recuperação de conversas
- **Busca de conversas**: Busca por título e conteúdo das mensagens
- **Configuração dinâmica**: Gerenciamento de configurações de providers via API
- **Sessões de chat**: Criação e gerenciamento de sessões de conversa
- **Documentação interativa**: Interface Scalar para testar e explorar a API
- **Tratamento de erros**: Middleware para tratamento centralizado de erros
- **CORS configurado**: Suporte para comunicação com frontend

## Instalação e primeira execução

### Pré-requisitos

- .NET 10 SDK instalado
- Para usar Ollama localmente, o serviço deve estar rodando em `http://localhost:11434`

### Instalação e execução

1. **Navegue até o diretório do projeto**:
```bash
cd backend/ChatBotApi/ChatBotApi
```

2. **Restaure as dependências**:
```bash
dotnet restore
```

3. **Execute o projeto**:
```bash
dotnet run
```

A API estará disponível em `http://localhost:5000`

**Documentação da API**: Acesse `http://localhost:5000/scalar/v1` para ver a documentação interativa (interface Scalar)

### Build de produção

```bash
dotnet publish -c Release -o ./publish
cd publish
dotnet ChatBotApi.dll
```

## Endpoints da API

### POST /api/chat

Envia mensagens e recebe resposta via streaming SSE.

**Request:**
```json
{
  "messages": [
    {
      "role": "user",
      "content": "Olá, como você está?"
    }
  ],
  "config": {
    "provider": "openai",
    "apiKey": "sk-...",
    "endpoint": "https://api.openai.com/v1",
    "model": "gpt-4o-mini"
  },
  "chatId": "opcional-id-da-sessao"
}
```

**Response:** Streaming SSE no formato:
```
data: {"content": "Olá! Estou bem, obrigado!", "done": false}

data: {"content": "", "done": true}

data: [DONE]
```

### GET /api/config

Retorna a configuração atual do provider.

**Response:**
```json
{
  "provider": "openai",
  "apiKey": "sk-...",
  "endpoint": "https://api.openai.com/v1",
  "model": "gpt-4o-mini"
}
```

### POST /api/config

Salva uma nova configuração de provider.

**Request:**
```json
{
  "provider": "ollama",
  "apiKey": "",
  "endpoint": "http://localhost:11434",
  "model": "phi3:mini"
}
```

### POST /api/chat/session

Cria uma nova sessão de chat.

**Response:**
```json
{
  "id": "guid-da-sessao",
  "title": "Nova conversa",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

### GET /api/chat/history

Retorna todas as sessões de chat.

**Response:**
```json
[
  {
    "id": "guid",
    "title": "Título da conversa",
    "timestamp": "2024-01-01T00:00:00Z",
    "messageCount": 5
  }
]
```

### GET /api/chat/history/search?q=termo

Busca conversas por termo.

### GET /api/chat/{id}

Retorna uma conversa específica com todas as mensagens.

### DELETE /api/chat/{id}

Deleta uma conversa específica.

## Providers suportados

### OpenAI

- **Provider:** `openai`
- **Endpoint:** `https://api.openai.com/v1` (padrão)
- **Modelos:** `gpt-4o-mini`, `gpt-4o`, `gpt-4-turbo`, `gpt-3.5-turbo`
- **Requer:** API Key

### Azure OpenAI

- **Provider:** `azure`
- **Endpoint:** URL do seu recurso Azure OpenAI (ex: `https://your-resource.openai.azure.com`)
- **Modelos:** Nome do deployment (ex: `gpt-4`, `gpt-35-turbo`)
- **Requer:** API Key e Endpoint

### Ollama (Local)

- **Provider:** `ollama`
- **Endpoint:** `http://localhost:11434` (padrão)
- **Modelos:** `phi3:mini`, `llama3:8b`, `mistral:7b`, `gemma:7b`
- **Requer:** Ollama rodando localmente

## Configuração

As configurações são salvas em `data/ai-config.json` (não versionado por segurança). Este arquivo é criado automaticamente na pasta `data/` quando a primeira configuração é salva.

### Configuração inicial

A primeira configuração deve ser feita via API (POST /api/config) ou criando manualmente o arquivo `data/ai-config.json` na pasta `ChatBotApi/ChatBotApi`:

```json
{
  "Provider": "openai",
  "ApiKey": "sua-api-key",
  "Endpoint": "https://api.openai.com/v1",
  "Model": "gpt-4o-mini"
}
```

### Histórico de conversas

O histórico de conversas é salvo automaticamente em `data/chat-history.json` na pasta do projeto. Este arquivo é criado automaticamente na primeira execução.

## Tecnologias e bibliotecas principais

### Framework e Core

- **ASP.NET Core 10**: Framework web para construção de APIs REST
- **C#**: Linguagem de programação
- **.NET 10**: Plataforma de desenvolvimento

### IA e Machine Learning

- **Microsoft.SemanticKernel**: Framework para integração com modelos de IA
- **Microsoft.SemanticKernel.Connectors.OpenAI**: Conector para OpenAI
- **Microsoft.SemanticKernel.Connectors.Ollama**: Conector para Ollama

### Documentação e API

- **Microsoft.AspNetCore.OpenApi**: Suporte OpenAPI nativo do ASP.NET Core
- **Scalar.AspNetCore**: Interface moderna de documentação API (alternativa gratuita ao Swagger)

### Utilitários

- **System.Text.Json**: Serialização JSON nativa do .NET

## Estrutura do projeto

```
ChatBotApi/
├── Controllers/
│   ├── ChatController.cs      # Endpoints de chat e histórico
│   └── ConfigController.cs    # Endpoints de configuração
├── Models/
│   ├── AIConfig.cs            # Modelo de configuração de IA
│   ├── ChatRequest.cs         # Modelo de requisição de chat
│   ├── ChatMessage.cs         # Modelo de mensagem
│   ├── ChatSession.cs         # Modelo de sessão de chat
│   └── StreamChunk.cs         # Modelo de chunk de streaming
├── Services/
│   ├── ConfigService.cs       # Gerenciamento de configurações
│   ├── ChatHistoryService.cs  # Gerenciamento de histórico
│   └── Interfaces/            # Interfaces dos serviços
├── Factories/
│   └── ChatClientFactory.cs   # Factory para criar clientes de IA
├── Middleware/
│   └── ErrorHandlingMiddleware.cs # Tratamento de erros
├── data/
│   ├── ai-config.json         # Configuração de IA (gerado)
│   └── chat-history.json      # Histórico de conversas (gerado)
└── Program.cs                 # Configuração da aplicação
```

## Segurança

- API keys são armazenadas localmente em `data/ai-config.json` (não versionado)
- API keys não são expostas em logs ou respostas públicas
- CORS configurado para permitir apenas o frontend (localhost:3000 e localhost:3001)
- Validação de inputs em todos os endpoints
- HTTPS redirection habilitado

## Troubleshooting

### Erro: "Configuração de IA não encontrada"

Configure o provider via POST /api/config antes de usar o chat, ou crie manualmente o arquivo `data/ai-config.json`.

### Erro: "Provider não suportado"

Verifique se o provider é `openai`, `azure` ou `ollama` (case-insensitive).

### Ollama não conecta

- Certifique-se de que o Ollama está rodando: `ollama serve`
- Verifique se o endpoint está correto (padrão: `http://localhost:11434`)
- Verifique se o modelo está instalado: `ollama list`

### Erro de CORS

- Verifique se o frontend está rodando na porta configurada (padrão: 3000)
- Ajuste as configurações de CORS em `Program.cs` se necessário

### Erro ao salvar histórico

- Verifique permissões de escrita na pasta `data/`
- Certifique-se de que o diretório `data/` existe

## Desenvolvimento

### Adicionar novo provider

1. Adicione o pacote NuGet do provider
2. Implemente a criação do cliente em `ChatClientFactory.cs`
3. Adicione validação em `ConfigService.cs`
4. Atualize a documentação

### Estrutura de código

- **Controllers**: Endpoints da API REST
- **Services**: Lógica de negócio e integração com providers
- **Models**: DTOs e modelos de dados
- **Factories**: Criação de objetos complexos (clientes de IA)
- **Middleware**: Tratamento de erros e logging
