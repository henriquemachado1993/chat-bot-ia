# Chat IA - Frontend

Frontend em Next.js para chatbot com inteligência artificial, suportando múltiplos providers de IA (OpenAI, Azure OpenAI e Ollama).

## O que é este projeto

Este é o frontend de uma aplicação de chat com IA que permite conversar com modelos de linguagem de diferentes provedores. A interface oferece uma experiência moderna e responsiva para interagir com assistentes de IA.

## Funcionalidades principais

- **Interface de chat moderna**: Interface limpa e intuitiva para conversas com IA
- **Múltiplos providers de IA**: Suporte para OpenAI, Azure OpenAI e Ollama (modelos locais)
- **Streaming de respostas**: Respostas em tempo real conforme são geradas
- **Histórico de conversas**: Sistema de histórico persistente com busca e navegação
- **Suporte completo a Markdown**: Renderização de Markdown com syntax highlighting para código
- **Temas claro e escuro**: Alternância entre temas claro e escuro
- **Configurações dinâmicas**: Configuração de provider e credenciais via interface
- **Busca de conversas**: Busca rápida no histórico de conversas

## Instalação e primeira execução

### Pré-requisitos

- Node.js 18 ou superior
- npm ou yarn
- Backend API rodando (veja instruções no README do backend)

### Instalação rápida

#### Linux/Mac

Execute o script de instalação:

```bash
cd frontend
bash install.sh
```

#### Windows

Execute o script de instalação:

```bash
cd frontend
install.bat
```

Os scripts irão:
- Verificar se o Node.js está instalado
- Instalar todas as dependências do projeto
- Criar o arquivo `.env.local` com as configurações básicas

### Configuração manual

Se preferir instalar manualmente:

1. Instale as dependências:
```bash
npm install
```

2. Crie o arquivo `.env.local` na raiz do projeto `frontend`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

3. Execute o projeto:
```bash
npm run dev
```

O aplicativo estará disponível em `http://localhost:3000`

## Scripts disponíveis

- `npm run dev`: Inicia o servidor de desenvolvimento
- `npm run build`: Cria o build de produção
- `npm start`: Inicia o servidor de produção (após build)
- `npm run lint`: Executa o linter para verificar o código

## Tecnologias e bibliotecas principais

### Framework e Core

- **Next.js 14**: Framework React com App Router para renderização server-side e roteamento
- **React 18**: Biblioteca para construção de interfaces de usuário
- **TypeScript**: Linguagem para type-safety e melhor experiência de desenvolvimento

### Estilização

- **Tailwind CSS**: Framework CSS utility-first para estilização rápida e responsiva
- **PostCSS**: Processador CSS para transformações

### Renderização de conteúdo

- **react-markdown**: Biblioteca para renderizar Markdown em React
- **remark-gfm**: Plugin para suporte a GitHub Flavored Markdown (tabelas, checkboxes, etc)
- **rehype-highlight**: Plugin para syntax highlighting em blocos de código
- **rehype-raw**: Plugin para processar HTML bruto no Markdown
- **highlight.js**: Biblioteca de syntax highlighting

### Utilitários

- **lucide-react**: Biblioteca de ícones moderna e leve
- **clsx**: Utilitário para construção condicional de classes CSS

### Desenvolvimento

- **ESLint**: Linter para manter qualidade e consistência do código
- **Autoprefixer**: Adiciona prefixos de vendor automaticamente ao CSS

## Integração com backend

O frontend se comunica com o backend através de uma API REST:

- `POST /api/chat`: Envia mensagens e recebe respostas via Server-Sent Events (SSE)
- `GET /api/config`: Obtém a configuração atual do provider
- `POST /api/config`: Salva uma nova configuração de provider

## Variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto `frontend`:

```env
# URL do backend API
NEXT_PUBLIC_API_URL=https://localhost:5000
```

Para produção, ajuste a URL conforme necessário.

## Build de produção

Para criar um build de produção:

```bash
npm run build
npm start
```

O build otimizado estará disponível na porta 3000 (ou na porta configurada).

## Docker

O projeto inclui suporte a Docker. Veja o `Dockerfile` e `docker-compose.yml` para mais detalhes sobre deploy em containers.

## Documentação adicional

Para mais informações sobre arquitetura, testes e exemplos de uso, consulte a pasta `docs/` no diretório do frontend.
