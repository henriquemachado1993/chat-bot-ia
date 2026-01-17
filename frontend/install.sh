#!/bin/bash

# Script de instalação do Frontend - Chat IA
# Execute com: bash install.sh

set -e  # Para em caso de erro

echo "Instalando Chat IA - Frontend"
echo ""

# Verifica Node.js
echo "Verificando Node.js..."
if ! command -v node &> /dev/null; then
    echo "Node.js não encontrado!"
    echo "Por favor, instale Node.js 18+ em https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "Aviso: Node.js versão $NODE_VERSION detectada. Recomendado: 18+"
fi

echo "Node.js $(node -v) encontrado"
echo ""

# Instala dependências
echo "Instalando dependências..."
npm install

echo ""
echo "Instalação concluída!"
echo ""

# Cria .env.local se não existir
if [ ! -f .env.local ]; then
    echo "Criando .env.local..."
    cat > .env.local << EOF
# Backend API URL
NEXT_PUBLIC_API_URL=https://localhost:5000
EOF
    echo ".env.local criado"
fi

echo ""
echo "Tudo pronto!"
echo ""
echo "Para executar o projeto:"
echo "  npm run dev"
echo ""
echo "Para build de produção:"
echo "  npm run build"
echo "  npm start"
echo ""
echo "Acesse: http://localhost:3000"
echo ""
