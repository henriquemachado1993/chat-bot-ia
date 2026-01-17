# Chat IA - Frontend

Frontend em Next.js 14+ para chatbot com inteligência artificial, suportando múltiplos providers (OpenAI, Azure OpenAI e Ollama).

## 🚀 Funcionalidades

- ✅ Interface de chat moderna e responsiva
- ✅ Suporte a múltiplos providers de IA:
  - OpenAI (GPT-4, GPT-3.5)
  - Azure OpenAI
  - Ollama (modelos locais)
- ✅ Streaming de respostas em tempo real
- ✅ Histórico de conversas persistente (localStorage)
- ✅ Configurações sincronizadas entre frontend e backend
- ✅ Configurações dinâmicas via modal
- ✅ **Suporte completo a Markdown** com syntax highlighting
- ✅ Formatação de código com destaque de sintaxe
- ✅ Temas claro e escuro
- ✅ Totalmente responsivo
- ✅ TypeScript para type-safety
- ✅ Fallback inteligente (backend → localStorage)

## 📋 Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- Backend API rodando (veja instruções no backend)

## 🛠️ Instalação

1. **Clone o repositório**
```bash
cd frontend
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**

Crie um arquivo `.env.local` na raiz do projeto:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

4. **Execute o projeto**

```bash
npm run dev
```

O aplicativo estará disponível em `http://localhost:3000`

## 🏗️ Estrutura do Projeto

```
frontend/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Layout principal
│   ├── page.tsx             # Página inicial
│   └── globals.css          # Estilos globais
├── components/              # Componentes React
│   ├── ChatInterface.tsx    # Interface principal do chat
│   ├── ChatHeader.tsx       # Cabeçalho com controles
│   ├── MessageList.tsx      # Lista de mensagens
│   ├── MessageInput.tsx     # Input para enviar mensagens
│   ├── ConfigModal.tsx      # Modal de configurações
│   └── ThemeToggle.tsx      # Toggle de tema
├── hooks/                   # Hooks personalizados
│   ├── useChat.ts           # Gerencia estado do chat
│   ├── useConfig.ts         # Gerencia configurações
│   └── useTheme.ts          # Gerencia tema
├── types/                   # Definições TypeScript
│   ├── chat.ts              # Types do chat
│   └── config.ts            # Types de configuração
├── utils/                   # Utilitários
│   ├── api.ts               # Cliente da API
│   └── storage.ts           # Persistência local
└── package.json
```

## ⚙️ Configuração

### Providers Suportados

#### 1. OpenAI
- **API Key**: Obtenha em https://platform.openai.com
- **Endpoint**: `https://api.openai.com/v1` (padrão)
- **Modelos sugeridos**: `gpt-4o-mini`, `gpt-4o`, `gpt-3.5-turbo`

#### 2. Azure OpenAI
- **API Key**: Obtenha no Azure Portal
- **Endpoint**: URL do seu recurso Azure OpenAI
- **Modelo**: Nome do deployment (não o nome do modelo base)

#### 3. Ollama (Local)
- **Endpoint**: `http://localhost:11434` (padrão)
- **Modelos sugeridos**: `phi3:mini`, `llama3:8b`, `mistral:7b`
- **Requisito**: Ollama instalado e rodando (`ollama serve`)

### Como Configurar

1. Clique no ícone de configurações (⚙️) no canto superior direito
2. Selecione o provider desejado
3. Preencha as informações necessárias:
   - **OpenAI/Azure**: API Key obrigatória
   - **Ollama**: Apenas endpoint e modelo
4. Escolha o modelo
5. Clique em "Salvar Configurações"

**Nota**: As configurações são salvas automaticamente no backend e sincronizadas com o localStorage. Se o backend estiver offline, a configuração é salva apenas localmente até que a conexão seja restabelecida.

## 🎨 Temas

O aplicativo suporta temas claro e escuro:
- Alterna automaticamente com base na preferência do sistema
- Pode ser alterado manualmente via botão no header
- Preferência salva no localStorage

## 📦 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Executar build de produção
npm start

# Linting
npm run lint
```

## 🐳 Docker

### Construir a imagem

```bash
docker build -t chatbot-frontend .
```

### Executar o container

```bash
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=http://localhost:5000 \
  chatbot-frontend
```

### Docker Compose (Frontend + Backend)

Na raiz do projeto principal:

```bash
docker-compose up
```

## 🔧 Desenvolvimento

### Adicionar novo componente

```typescript
// components/MeuComponente.tsx
'use client';

export function MeuComponente() {
  return <div>Meu Componente</div>;
}
```

### Criar novo hook

```typescript
// hooks/useMeuHook.ts
'use client';

import { useState } from 'react';

export function useMeuHook() {
  const [state, setState] = useState(null);
  return { state, setState };
}
```

## 🌐 Comunicação com Backend

O frontend se comunica com o backend via REST API:

### Endpoints utilizados

- **POST /api/chat**: Envia mensagem e recebe resposta via Server-Sent Events (SSE)
- **GET /api/config**: Obtém configuração atual do backend
- **POST /api/config**: Salva nova configuração no backend

### Sincronização de Configuração

O sistema implementa um mecanismo de sincronização inteligente:

1. **Carregamento Inicial**:
   - Tenta carregar do backend primeiro
   - Se falhar, usa localStorage como fallback
   - Se ambos falharem, usa configuração padrão

2. **Salvamento**:
   - Salva no backend (principal)
   - Sincroniza com localStorage (cache)
   - Se backend falhar, salva apenas localmente

3. **Formato de Dados**:
```json
{
  "provider": "openai",
  "apiKey": "sk-...",
  "endpoint": "https://api.openai.com/v1",
  "model": "gpt-4o-mini"
}
```

### Formato de Streaming

O backend envia chunks via SSE no formato:

```
data: {"content": "texto", "done": false}
data: {"content": "mais texto", "done": false}
data: [DONE]
```

Para mais detalhes sobre a arquitetura de sincronização, veja [CONFIG_SYNC.md](./CONFIG_SYNC.md).

## 🎯 Funcionalidades Futuras

- [x] Suporte a markdown nas mensagens ✅
- [ ] Exportar conversas para PDF/TXT
- [ ] Múltiplas conversas (tabs)
- [ ] Configurações avançadas (temperatura, max tokens)
- [ ] Upload de arquivos/imagens
- [ ] Compartilhamento de conversas
- [ ] Copiar código com um clique
- [ ] Renderização de LaTeX para fórmulas matemáticas

## 🐛 Troubleshooting

### Erro: "Erro ao comunicar com o servidor"

- Verifique se o backend está rodando
- Confirme a URL da API no `.env.local`
- Verifique CORS no backend

### Ollama não funciona

- Execute `ollama serve` antes de usar
- Confirme que está rodando em `http://localhost:11434`
- Teste com `ollama list` para ver modelos disponíveis

### Build falha

- Delete `.next` e `node_modules`
- Execute `npm install` novamente
- Verifique versão do Node.js (18+)

### Erro: "307 Temporary Redirect" ou problemas com HTTPS

Se o backend estiver rodando em `https://localhost:5001`:

1. **Configure a URL correta** no `.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=https://localhost:5001
   ```

2. **Certificado SSL auto-assinado**: O navegador pode bloquear requisições para `https://localhost:5001` se o certificado não for confiável.
   
   **Solução**: Aceite o certificado no navegador:
   - Acesse `https://localhost:5001/api/config` diretamente no navegador
   - Clique em "Avançado" → "Continuar para localhost (não seguro)"
   - Depois disso, as requisições do frontend funcionarão

3. **Alternativa**: Use apenas HTTP (sem HTTPS):
   - No backend, rode com o perfil "http" (porta 5000)
   - Configure: `NEXT_PUBLIC_API_URL=http://localhost:5000`

## 📄 Licença

MIT

## 👨‍💻 Desenvolvimento

Desenvolvido com ❤️ usando:
- [Next.js 14](https://nextjs.org/)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)

---

Para dúvidas ou sugestões, abra uma issue no repositório.
