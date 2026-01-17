@echo off
REM Script de instalação do Frontend - Chat IA
REM Execute com: install.bat

echo Instalando Chat IA - Frontend
echo.

REM Verifica Node.js
echo Verificando Node.js...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Node.js não encontrado!
    echo Por favor, instale Node.js 18+ em https://nodejs.org/
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo Node.js %NODE_VERSION% encontrado
echo.

REM Instala dependências
echo Instalando dependências...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo Erro ao instalar dependências
    exit /b 1
)

echo.
echo Instalação concluída!
echo.

REM Cria .env.local se não existir
if not exist .env.local (
    echo Criando .env.local...
    (
        echo # Backend API URL
        echo NEXT_PUBLIC_API_URL=https://localhost:5000
    ) > .env.local
    echo .env.local criado
)

echo.
echo Tudo pronto!
echo.
echo Para executar o projeto:
echo   npm run dev
echo.
echo Para build de produção:
echo   npm run build
echo   npm start
echo.
echo Acesse: http://localhost:3000
echo.

pause
