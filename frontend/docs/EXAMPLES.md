# 💡 Exemplos de Uso - Frontend Chat IA

## 🎯 Casos de Uso

### 1. Assistente de Programação

**Configuração:**
- Provider: OpenAI
- Modelo: `gpt-4o` (melhor para código)

**Exemplos de perguntas:**
```
"Como criar um componente React com TypeScript?"
"Explique hooks do React"
"Otimize esta função: [colar código]"
"Encontre o bug neste código: [colar código]"
```

### 2. Estudos e Aprendizado

**Configuração:**
- Provider: OpenAI ou Ollama
- Modelo: `gpt-4o-mini` ou `phi3:mini`

**Exemplos:**
```
"Explique inteligência artificial de forma simples"
"Quais são os principais conceitos de TypeScript?"
"Me ajude a estudar para prova de matemática"
"Resuma este texto: [colar texto]"
```

### 3. Uso Local e Privado (Ollama)

**Configuração:**
- Provider: Ollama
- Endpoint: `http://localhost:11434`
- Modelo: `llama3:8b` ou `mistral:7b`

**Vantagens:**
- ✅ 100% privado (nada sai do seu computador)
- ✅ Sem custo de API
- ✅ Funciona offline
- ✅ Sem limites de uso

**Exemplos:**
```
"Analise este documento confidencial: [texto]"
"Processe estes dados sensíveis: [dados]"
"Gere ideias para projeto pessoal"
```

### 4. Prototipagem Rápida

**Configuração:**
- Provider: OpenAI
- Modelo: `gpt-4o-mini` (rápido e barato)

**Exemplos:**
```
"Crie 10 nomes para minha startup de tecnologia"
"Gere uma descrição de produto para [produto]"
"Escreva um email profissional sobre [assunto]"
"Crie um outline para apresentação sobre [tema]"
```

## 🔧 Configurações Recomendadas

### Para Desenvolvimento

```
Provider: Ollama (grátis, local)
Endpoint: http://localhost:11434
Modelo: phi3:mini
Uso: Testes rápidos, experimentação
```

### Para Produção

```
Provider: OpenAI
Modelo: gpt-4o-mini
Uso: Respostas rápidas e econômicas
```

### Para Qualidade Máxima

```
Provider: OpenAI ou Azure
Modelo: gpt-4o
Uso: Tarefas complexas, código, análises
```

### Para Dados Sensíveis

```
Provider: Ollama
Modelo: llama3:8b ou superior
Uso: Privacidade total
```

## 📝 Boas Práticas

### 1. Mensagens Efetivas

**❌ Ruim:**
```
"me ajuda"
"não funciona"
"como faz?"
```

**✅ Bom:**
```
"Como implementar autenticação JWT em Node.js?"
"Meu código retorna erro X ao fazer Y. Como corrigir?"
"Explique o conceito de closures em JavaScript com exemplos"
```

### 2. Contexto

**❌ Sem contexto:**
```
"Corrija este código: função()"
```

**✅ Com contexto:**
```
"Tenho este código React que deveria renderizar uma lista, mas está dando erro:
[código]

O erro é: [erro]

Como corrigir?"
```

### 3. Iteração

```
1ª mensagem: "Como criar uma API REST?"
2ª mensagem: "Pode dar um exemplo em Node.js?"
3ª mensagem: "Agora adicione autenticação"
4ª mensagem: "Como adicionar validação de dados?"
```

## 🎨 Personalização

### Alterar Cores (Tailwind)

Edite `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#0ea5e9',  // Mude para sua cor
        600: '#0284c7',
      },
    },
  },
}
```

### Alterar Textos

Edite `components/MessageList.tsx`:

```typescript
<h2 className="text-2xl font-bold mb-2">
  Seu Título Aqui!  // Personalize
</h2>
<p className="text-gray-600">
  Sua mensagem de boas-vindas  // Personalize
</p>
```

### Alterar Modelos Padrão

Edite `types/config.ts`:

```typescript
export const DEFAULT_CONFIGS = {
  openai: {
    model: 'seu-modelo-preferido',  // Altere aqui
  },
  // ...
};
```

### Adicionar Novo Provider

1. **Atualizar types:**

```typescript
// types/config.ts
type AIProvider = 'openai' | 'azure' | 'ollama' | 'anthropic';

DEFAULT_CONFIGS.anthropic = {
  provider: 'anthropic',
  endpoint: 'https://api.anthropic.com',
  model: 'claude-3-opus',
  apiKey: '',
};

PROVIDER_LABELS.anthropic = 'Anthropic Claude';

MODEL_SUGGESTIONS.anthropic = ['claude-3-opus', 'claude-3-sonnet'];
```

2. **Atualizar modal:**

O componente `ConfigModal` automaticamente pegará o novo provider!

## 🚀 Exemplos Avançados

### Integração com Outras APIs

Você pode estender o backend para adicionar:

1. **Busca na Web**
```
"Pesquise as últimas notícias sobre [assunto]"
```

2. **Geração de Imagens**
```
"Gere uma imagem de [descrição]"
```

3. **Análise de Dados**
```
"Analise este CSV: [dados]"
```

### Plugins com Semantic Kernel

O backend usará Semantic Kernel para adicionar funcionalidades como:

```
"Qual é o clima hoje?"  → Plugin de clima
"Quanto é 234 * 567?"   → Plugin de matemática
"Lembre-me amanhã de [tarefa]"  → Plugin de lembretes
```

## 📊 Comparação de Providers

### OpenAI

**Prós:**
- ✅ Mais fácil de começar
- ✅ Modelos de alta qualidade
- ✅ Boa documentação
- ✅ APIs estáveis

**Contras:**
- ❌ Custo por token
- ❌ Requer internet
- ❌ Dados enviados para OpenAI

**Melhor para:**
- Aplicações em produção
- Qualidade de resposta
- Facilidade de uso

### Azure OpenAI

**Prós:**
- ✅ Integração com Azure
- ✅ Compliance empresarial
- ✅ SLA garantido
- ✅ Modelos OpenAI

**Contras:**
- ❌ Setup mais complexo
- ❌ Custo similar ao OpenAI
- ❌ Requer conta Azure

**Melhor para:**
- Empresas
- Aplicações corporativas
- Compliance rigoroso

### Ollama

**Prós:**
- ✅ 100% gratuito
- ✅ Privacidade total
- ✅ Funciona offline
- ✅ Sem limites de uso

**Contras:**
- ❌ Requer hardware decente
- ❌ Modelos menores (geralmente)
- ❌ Setup inicial

**Melhor para:**
- Desenvolvimento
- Dados sensíveis
- Uso intensivo
- Experimentação

## 💰 Estimativa de Custos (OpenAI)

### GPT-4o-mini (Recomendado)

- Input: $0.15 por 1M tokens
- Output: $0.60 por 1M tokens

**Exemplo:** 1000 mensagens médias = ~$0.50 USD

### GPT-4o

- Input: $5.00 por 1M tokens
- Output: $15.00 por 1M tokens

**Exemplo:** 1000 mensagens médias = ~$15 USD

### Dica de Economia

Use Ollama para:
- Desenvolvimento
- Testes
- Uso pessoal intensivo

Use OpenAI para:
- Produção
- Melhor qualidade
- Features específicas

## 🎯 Casos de Uso do Mundo Real

### 1. Atendimento ao Cliente

```javascript
// Configuração
Provider: OpenAI
Modelo: gpt-4o-mini
Temperatura: 0.7 (criatividade moderada)

// Exemplos
"Como posso rastrear meu pedido?"
"Preciso cancelar minha assinatura"
"Qual o prazo de entrega para [produto]?"
```

### 2. Assistente de Código

```javascript
// Configuração
Provider: OpenAI
Modelo: gpt-4o (melhor para código)

// Exemplos
"Revise este pull request"
"Explique este código complexo"
"Sugira melhorias de performance"
```

### 3. Tutor de Estudos

```javascript
// Configuração
Provider: Ollama (privacidade)
Modelo: llama3:8b

// Exemplos
"Me faça perguntas sobre [matéria]"
"Corrija minha redação"
"Explique este conceito de forma simples"
```

### 4. Brainstorming Criativo

```javascript
// Configuração
Provider: OpenAI
Modelo: gpt-4o
Temperatura: 0.9 (máxima criatividade)

// Exemplos
"100 ideias para startup de tecnologia"
"Nome criativo para aplicativo de [categoria]"
"Crie uma história sobre [tema]"
```

## 🔐 Segurança e Privacidade

### Dados armazenados localmente (navegador):
- ✅ Cache de configurações (localStorage - como fallback)
- ✅ Histórico de mensagens (localStorage)
- ✅ Preferências de tema (localStorage)

### Dados armazenados no backend:
- 💾 Configuração do chatbot (arquivo no servidor)
- 💾 Provider, API key, endpoint, modelo

### Dados enviados para APIs externas (OpenAI/Azure):
- 📤 Mensagens do chat
- 📤 Histórico da conversa (contexto)

### Como funciona a sincronização:
1. **Salvamento**: Configuração é salva no backend E no localStorage
2. **Carregamento**: Tenta carregar do backend, com fallback para localStorage
3. **Benefício**: Configuração persiste entre diferentes navegadores/dispositivos

### Recomendações:
- 🔒 Use HTTPS em produção
- 🔒 Não compartilhe API keys
- 🔒 Use Ollama para dados sensíveis
- 🔒 Limpe histórico regularmente

## 📚 Recursos Adicionais

### Documentação Oficial

- [Next.js Docs](https://nextjs.org/docs)
- [OpenAI API](https://platform.openai.com/docs)
- [Azure OpenAI](https://learn.microsoft.com/azure/ai-services/openai/)
- [Ollama](https://ollama.com/docs)

### Comunidade

- [Next.js GitHub](https://github.com/vercel/next.js)
- [OpenAI Community](https://community.openai.com)
- [Ollama Discord](https://discord.gg/ollama)

---

**Explore e experimente! 🚀**

Este chatbot é altamente personalizável e extensível para atender suas necessidades específicas.
