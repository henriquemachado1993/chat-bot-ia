# Arquitetura do Frontend - Chat IA

Este documento descreve a arquitetura e decisões de design do frontend.

## 📐 Visão Geral

O frontend é construído com Next.js 14+ usando o App Router, React 18, TypeScript e Tailwind CSS. Segue uma arquitetura baseada em componentes com separação clara de responsabilidades.

## 🏗️ Estrutura de Pastas

```
frontend/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Layout raiz da aplicação
│   ├── page.tsx           # Página inicial (chat)
│   └── globals.css        # Estilos globais
│
├── components/            # Componentes React
│   ├── ChatInterface.tsx  # Componente principal que orquestra tudo
│   ├── ChatHeader.tsx     # Cabeçalho com logo e controles
│   ├── MessageList.tsx    # Renderiza lista de mensagens
│   ├── MessageInput.tsx   # Input para digitar mensagens
│   ├── ConfigModal.tsx    # Modal de configurações
│   └── ThemeToggle.tsx    # Toggle dark/light mode
│
├── hooks/                 # Custom React Hooks
│   ├── useChat.ts        # Gerencia estado e lógica do chat
│   ├── useConfig.ts      # Gerencia configurações do app
│   └── useTheme.ts       # Gerencia tema dark/light
│
├── types/                # Definições TypeScript
│   ├── chat.ts          # Types relacionados ao chat
│   ├── config.ts        # Types de configuração
│   └── index.ts         # Exports centralizados
│
├── utils/               # Funções utilitárias
│   ├── api.ts          # Cliente HTTP para comunicação com backend
│   └── storage.ts      # Abstração do localStorage
│
└── public/             # Assets estáticos
    └── robots.txt
```

## 🎯 Camadas da Aplicação

### 1. Camada de Apresentação (Components)

**Responsabilidade:** Renderização da UI e interação com o usuário.

- **ChatInterface**: Componente principal que coordena todos os outros
- **ChatHeader**: Exibe informações e controles
- **MessageList**: Renderiza mensagens com scroll automático
- **MessageInput**: Captura input do usuário
- **ConfigModal**: Interface de configuração
- **ThemeToggle**: Controle de tema

**Características:**
- Componentes funcionais com hooks
- Props tipadas com TypeScript
- Uso de `'use client'` quando necessário (interatividade)
- Responsivos e acessíveis

### 2. Camada de Lógica de Negócio (Hooks)

**Responsabilidade:** Estado, efeitos colaterais e lógica de negócio.

#### useChat
```typescript
const {
  messages,      // Array de mensagens
  isLoading,     // Estado de carregamento
  error,         // Erros
  sendMessage,   // Envia mensagem
  clearHistory,  // Limpa histórico
  cancelRequest  // Cancela requisição
} = useChat(config);
```

**Funcionalidades:**
- Gerencia array de mensagens
- Integração com API via streaming
- Persistência automática no localStorage
- Tratamento de erros
- Cancelamento de requisições

#### useConfig
```typescript
const {
  config,          // Configuração atual
  isLoaded,        // Se já carregou
  saveConfig,      // Salva configuração
  updateProvider,  // Atualiza provider
  updateField,     // Atualiza campo específico
  isConfigValid    // Valida configuração
} = useConfig();
```

**Funcionalidades:**
- Carrega/salva configurações
- Validação de dados
- Defaults por provider
- Persistência automática

#### useTheme
```typescript
const {
  theme,         // 'light' | 'dark'
  isLoaded,      // Se já carregou
  toggleTheme,   // Alterna tema
  setLightTheme, // Define tema claro
  setDarkTheme   // Define tema escuro
} = useTheme();
```

**Funcionalidades:**
- Detecta preferência do sistema
- Persiste escolha do usuário
- Aplica classe no documento

### 3. Camada de Dados (Utils)

**Responsabilidade:** Comunicação com APIs e persistência.

#### api.ts
```typescript
// Streaming de mensagens
sendMessageStream(messages, config): AsyncGenerator<string>

// Gerenciamento de configurações
saveConfig(config): Promise<void>
loadConfig(): Promise<AIConfig | null>
```

**Características:**
- Generator functions para streaming
- Tratamento de erros com classes customizadas
- Parsing de SSE (Server-Sent Events)

#### storage.ts
```typescript
// Configurações
saveConfigToStorage(config)
loadConfigFromStorage()

// Mensagens
saveMessagesToStorage(messages)
loadMessagesFromStorage()
clearMessagesFromStorage()

// Tema
saveThemeToStorage(theme)
loadThemeFromStorage()
```

**Características:**
- Abstração do localStorage
- Tratamento de erros
- Serialização/deserialização automática

### 4. Camada de Tipos (Types)

**Responsabilidade:** Definições de tipos TypeScript.

```typescript
// chat.ts
type MessageRole = 'user' | 'assistant' | 'system';
interface Message { id, role, content, timestamp }
interface ChatState { messages, isLoading, error }

// config.ts
type AIProvider = 'openai' | 'azure' | 'ollama';
interface AIConfig { provider, apiKey, endpoint, model }
```

## 🔄 Fluxo de Dados

### Envio de Mensagem

```
1. Usuário digita mensagem no MessageInput
   ↓
2. MessageInput.onSend() é chamado
   ↓
3. useChat.sendMessage() é executado
   ↓
4. Mensagem do usuário é adicionada ao estado
   ↓
5. api.sendMessageStream() faz requisição HTTP
   ↓
6. Backend responde via SSE (chunks)
   ↓
7. useChat atualiza mensagem do assistente progressivamente
   ↓
8. MessageList renderiza novas mensagens
   ↓
9. Scroll automático para o fim
```

### Alteração de Configuração

```
1. Usuário abre ConfigModal
   ↓
2. Preenche formulário
   ↓
3. Clica em "Salvar"
   ↓
4. ConfigModal.onSave() é chamado
   ↓
5. useConfig.saveConfig() persiste no localStorage
   ↓
6. Estado é atualizado
   ↓
7. useChat recebe nova config via props
   ↓
8. Próximas mensagens usam nova configuração
```

## 🎨 Design Patterns

### 1. Container/Presenter Pattern

- **Container**: `ChatInterface` (gerencia estado)
- **Presenters**: `MessageList`, `MessageInput`, etc. (apenas renderização)

### 2. Custom Hooks Pattern

Encapsula lógica reutilizável:
- `useChat`: Lógica do chat
- `useConfig`: Lógica de configuração
- `useTheme`: Lógica de temas

### 3. Composition Pattern

Componentes pequenos e compostos:
```tsx
<ChatInterface>
  <ChatHeader />
  <MessageList />
  <MessageInput />
  <ConfigModal />
</ChatInterface>
```

### 4. Render Props / Controlled Components

```tsx
<MessageInput
  onSend={handleSend}
  onCancel={handleCancel}
  isLoading={isLoading}
  disabled={!isValid}
/>
```

## 🔐 Segurança

### 1. API Keys
- Armazenadas apenas no localStorage do browser
- Nunca commitadas no git (.gitignore)
- Enviadas via HTTPS em produção

### 2. Sanitização
- Input validado antes de envio
- XSS prevenido via React (escaping automático)

### 3. CORS
- Configurado no backend
- Apenas origens permitidas

## ⚡ Performance

### 1. Code Splitting
- Next.js faz automaticamente
- Componentes carregados sob demanda

### 2. Memoization
- Callbacks memoizados com `useCallback`
- Evita re-renders desnecessários

### 3. Lazy Loading
- Componentes carregados quando necessário
- Images otimizadas pelo Next.js

### 4. Streaming
- Respostas renderizadas progressivamente
- UX mais fluida

## 🧪 Testabilidade

### Estrutura testável:
- Hooks isolados
- Componentes puros (presenter)
- Utils com funções puras
- Mocks fáceis de criar

### Exemplo de teste (futuro):
```typescript
describe('useChat', () => {
  it('adiciona mensagem do usuário', () => {
    const { result } = renderHook(() => useChat(mockConfig));
    act(() => {
      result.current.sendMessage('Olá');
    });
    expect(result.current.messages).toHaveLength(1);
  });
});
```

## 🚀 Deploy

### Ambientes:

1. **Desenvolvimento**: `npm run dev`
   - Hot reload
   - Source maps
   - Debug mode

2. **Produção**: `npm run build && npm start`
   - Otimizado
   - Minificado
   - Server-side rendering

3. **Docker**: `docker build && docker run`
   - Isolado
   - Reproduzível
   - Pronto para orquestração

## 📱 Responsividade

### Breakpoints (Tailwind):
- `sm`: 640px (mobile landscape)
- `md`: 768px (tablet)
- `lg`: 1024px (desktop)
- `xl`: 1280px (large desktop)

### Estratégia:
- Mobile-first design
- Layout flexível
- Touch-friendly (botões grandes)

## 🎨 Temas

### Sistema de Temas:
- CSS Variables para cores
- Classe `.dark` no root
- Tailwind dark mode
- Transições suaves

## 🔮 Extensibilidade

### Adicionar novo provider:

1. Atualizar `types/config.ts`:
```typescript
type AIProvider = 'openai' | 'azure' | 'ollama' | 'novo';
```

2. Adicionar defaults:
```typescript
DEFAULT_CONFIGS.novo = { ... }
```

3. Atualizar modal com nova opção

### Adicionar nova funcionalidade:

1. Criar hook se necessário
2. Criar componente
3. Integrar no `ChatInterface`

## 📊 Monitoramento (Futuro)

Possíveis adições:
- Analytics (Google Analytics, Plausible)
- Error tracking (Sentry)
- Performance monitoring (Vercel Analytics)

## 🔄 Estado Global (Futuro)

Se necessário, considerar:
- Context API (leve)
- Zustand (médio)
- Redux Toolkit (complexo)

Atualmente, props drilling é suficiente devido à simplicidade.

---

Esta arquitetura é escalável, manutenível e segue as melhores práticas do React e Next.js.
