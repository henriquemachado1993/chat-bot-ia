# 🚀 Quick Start - Chat IA Frontend

Guia super rápido para começar em 5 minutos!

## ⚡ Instalação Expressa

```bash
# 1. Entre na pasta
cd frontend

# 2. Instale dependências
npm install

# 3. Configure variáveis
echo "NEXT_PUBLIC_API_URL=http://localhost:5000" > .env.local

# 4. Execute
npm run dev
```

Pronto! Abra http://localhost:3000

## ⚙️ Configuração Rápida

### Opção 1: OpenAI (Mais Popular)

1. Obtenha API Key em https://platform.openai.com/api-keys
2. No app, clique em ⚙️ (configurações)
3. Escolha "OpenAI"
4. Cole a API Key
5. Modelo: `gpt-4o-mini`
6. Salvar ✓

### Opção 2: Ollama (Grátis e Local)

```bash
# Instale Ollama
curl -fsSL https://ollama.com/install.sh | sh

# Baixe um modelo
ollama pull phi3:mini

# Execute
ollama serve
```

No app:
1. ⚙️ → "Ollama (Local)"
2. Endpoint: `http://localhost:11434`
3. Modelo: `phi3:mini`
4. Salvar ✓

## 📝 Comandos Úteis

```bash
# Desenvolvimento
npm run dev

# Build
npm run build

# Produção
npm start

# Lint
npm run lint

# Docker
docker build -t chatbot-frontend .
docker run -p 3000:3000 chatbot-frontend
```

## ❓ Problemas?

**Backend não conecta?**
- Verifique se está rodando na porta 5000
- Confira o `.env.local`

**Ollama não funciona?**
```bash
ollama serve  # Execute isso primeiro!
```

**Build falha?**
```bash
rm -rf node_modules .next
npm install
```

## 📚 Mais Informações

- [README.md](README.md) - Documentação completa
- [SETUP.md](SETUP.md) - Guia detalhado de configuração
- [ARCHITECTURE.md](ARCHITECTURE.md) - Arquitetura do projeto

## 🎯 Próximos Passos

1. ✅ Configurar um provider
2. ✅ Enviar primeira mensagem
3. ✅ Testar tema dark/light
4. ✅ Explorar diferentes modelos
5. 🔜 Configurar backend

---

**Dica:** Use `gpt-4o-mini` da OpenAI para começar - é rápido e barato!
