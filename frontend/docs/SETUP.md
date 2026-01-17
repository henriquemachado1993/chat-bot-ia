# Guia de Configuração - Chat IA Frontend

Este guia fornece instruções detalhadas para configurar e executar o frontend do chatbot.

## 📋 Índice

1. [Instalação Rápida](#instalação-rápida)
2. [Configuração por Provider](#configuração-por-provider)
3. [Variáveis de Ambiente](#variáveis-de-ambiente)
4. [Execução em Diferentes Ambientes](#execução-em-diferentes-ambientes)
5. [Troubleshooting](#troubleshooting)

## 🚀 Instalação Rápida

### Passo 1: Instalar Node.js

Certifique-se de ter Node.js 18+ instalado:

```bash
node --version  # Deve mostrar v18.0.0 ou superior
```

Se não tiver, baixe em: https://nodejs.org/

### Passo 2: Instalar Dependências

```bash
cd frontend
npm install
```

### Passo 3: Configurar Variáveis de Ambiente

Copie o arquivo de exemplo:

```bash
cp .env.example .env.local
```

Edite `.env.local`:

```env
# URL do backend (ajuste conforme necessário)
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Passo 4: Executar

```bash
npm run dev
```

Acesse: http://localhost:3000

## ⚙️ Configuração por Provider

### 1. OpenAI

#### Obter API Key

1. Acesse https://platform.openai.com/
2. Faça login ou crie uma conta
3. Vá em "API Keys"
4. Clique em "Create new secret key"
5. Copie a key (ela só será mostrada uma vez!)

#### Configurar no App

1. Abra o chatbot em http://localhost:3000
2. Clique no ícone de configurações (⚙️)
3. Selecione "OpenAI"
4. Cole sua API Key
5. Escolha o modelo (ex: `gpt-4o-mini`)
6. Salve

#### Modelos Recomendados

- **gpt-4o-mini**: Mais rápido e barato, ótimo para uso geral
- **gpt-4o**: Mais poderoso, melhor para tarefas complexas
- **gpt-3.5-turbo**: Mais econômico

### 2. Azure OpenAI

#### Pré-requisitos

1. Conta Azure ativa
2. Recurso Azure OpenAI criado
3. Modelo deployado

#### Obter Credenciais

1. Acesse o Azure Portal
2. Vá para seu recurso OpenAI
3. Em "Keys and Endpoint":
   - Copie a KEY 1 ou KEY 2
   - Copie o Endpoint (ex: `https://your-resource.openai.azure.com`)
4. Em "Model deployments":
   - Anote o nome do deployment (não o modelo base!)

#### Configurar no App

1. Abra o chatbot
2. Configurações → Selecione "Azure OpenAI"
3. Preencha:
   - **API Key**: A key copiada
   - **Endpoint**: URL completa do recurso
   - **Modelo**: Nome do deployment (ex: `gpt-4-deployment`)
4. Salve

### 3. Ollama (Local)

#### Instalar Ollama

**macOS/Linux:**
```bash
curl -fsSL https://ollama.com/install.sh | sh
```

**Windows:**
Baixe em https://ollama.com/download/windows

#### Baixar um Modelo

```bash
# Modelos recomendados para começar
ollama pull phi3:mini        # Pequeno e rápido (~2GB)
ollama pull llama3:8b        # Balanceado (~4.7GB)
ollama pull mistral:7b       # Bom desempenho (~4.1GB)
```

#### Executar Ollama

```bash
ollama serve
```

Deixe rodando em segundo plano.

#### Configurar no App

1. Abra o chatbot
2. Configurações → Selecione "Ollama (Local)"
3. Preencha:
   - **Endpoint**: `http://localhost:11434` (padrão)
   - **Modelo**: Nome do modelo baixado (ex: `phi3:mini`)
4. Salve

#### Verificar Modelos Disponíveis

```bash
ollama list
```

## 🌍 Variáveis de Ambiente

### Desenvolvimento (.env.local)

```env
# URL do backend
NEXT_PUBLIC_API_URL=http://localhost:5000

# Modo de desenvolvimento
NODE_ENV=development
```

### Produção (.env.production)

```env
# URL do backend em produção
NEXT_PUBLIC_API_URL=https://api.seudominio.com

# Modo de produção
NODE_ENV=production
```

### Docker (.env para docker-compose)

```env
NEXT_PUBLIC_API_URL=http://backend:5000
```

## 🖥️ Execução em Diferentes Ambientes

### Desenvolvimento Local

```bash
npm run dev
```

- Hot reload ativado
- Abre em http://localhost:3000
- Logs detalhados no console

### Build de Produção

```bash
# Build
npm run build

# Execute
npm start
```

- Otimizado e minificado
- Abre em http://localhost:3000

### Docker (Standalone)

```bash
# Build da imagem
docker build -t chatbot-frontend .

# Execute
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=http://localhost:5000 \
  chatbot-frontend
```

### Docker Compose (com Backend)

```bash
# Na raiz do projeto (onde está o docker-compose.yml)
docker-compose up -d

# Ver logs
docker-compose logs -f frontend

# Parar
docker-compose down
```

## 🐛 Troubleshooting

### Problema: "Module not found" ao executar

**Solução:**
```bash
# Limpe e reinstale
rm -rf node_modules package-lock.json
npm install
```

### Problema: "Erro ao comunicar com o servidor"

**Causas possíveis:**

1. **Backend não está rodando**
   ```bash
   # Verifique se o backend está ativo
   curl http://localhost:5000/health
   ```

2. **URL incorreta no .env**
   ```env
   # Corrija para a URL correta
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

3. **CORS bloqueando**
   - Verifique configurações de CORS no backend

### Problema: Ollama não conecta

**Soluções:**

1. **Verifique se está rodando**
   ```bash
   curl http://localhost:11434/api/version
   ```

2. **Inicie o serviço**
   ```bash
   ollama serve
   ```

3. **Verifique modelos disponíveis**
   ```bash
   ollama list
   ```

### Problema: Build falha com erro de memória

**Solução:**
```bash
# Aumente o limite de memória do Node
export NODE_OPTIONS="--max-old-space-size=4096"
npm run build
```

### Problema: Página em branco após deploy

**Causas e soluções:**

1. **Variáveis de ambiente não configuradas**
   - Certifique-se de que `NEXT_PUBLIC_API_URL` está definida

2. **Erro de build**
   ```bash
   # Verifique logs do build
   npm run build
   ```

3. **Problema com assets estáticos**
   - Verifique se a pasta `.next` foi gerada corretamente

### Problema: Tema não persiste

**Solução:**
- Limpe o localStorage do navegador
- Pressione F12 → Application → Local Storage → Clear

### Problema: Mensagens não aparecem

**Verificações:**

1. **Console do navegador (F12)**
   - Procure por erros em vermelho

2. **Network tab**
   - Verifique se as requisições para `/api/chat` estão sendo feitas

3. **Backend logs**
   - Verifique se o backend está recebendo as requisições

## 📞 Suporte

Se os problemas persistirem:

1. Verifique os logs completos:
   ```bash
   npm run dev 2>&1 | tee debug.log
   ```

2. Verifique versões:
   ```bash
   node --version
   npm --version
   ```

3. Limpe tudo e recomece:
   ```bash
   rm -rf node_modules .next package-lock.json
   npm install
   npm run dev
   ```

## 🎯 Próximos Passos

Após configurar o frontend:

1. ✅ Configure pelo menos um provider de IA
2. ✅ Teste enviando algumas mensagens
3. ✅ Experimente alternar entre temas
4. ✅ Configure o backend (quando disponível)
5. ✅ Teste com diferentes modelos

---

**Dica:** Mantenha este guia à mão durante o desenvolvimento!
