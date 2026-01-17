# 🧪 Guia de Testes - Frontend Chat IA

## 🎯 Como Testar o Frontend

### Pré-requisitos para Testes

- ✅ Dependências instaladas (`npm install`)
- ✅ Arquivo `.env.local` configurado
- ⏳ Backend rodando (opcional para testar apenas UI)

## 🧪 Testes Manuais

### 1. Teste de Inicialização

```bash
npm run dev
```

**Verificar:**
- ✅ Servidor inicia sem erros
- ✅ Aplicação abre em http://localhost:3000
- ✅ Console sem erros críticos
- ✅ Interface carrega corretamente

### 2. Teste de Tema

**Passos:**
1. Abrir aplicação
2. Clicar no ícone de sol/lua no header

**Verificar:**
- ✅ Tema alterna entre claro e escuro
- ✅ Ícone muda (Sol ↔ Lua)
- ✅ Todas as cores mudam apropriadamente
- ✅ Recarregar página mantém o tema escolhido

### 3. Teste de Modal de Configurações

**Passos:**
1. Clicar no ícone de engrenagem (⚙️)
2. Modal deve abrir

**Verificar:**
- ✅ Modal abre com animação suave
- ✅ 3 providers disponíveis (OpenAI, Azure, Ollama)
- ✅ Campos apropriados aparecem para cada provider
- ✅ Sugestões de modelo funcionam
- ✅ Botão "Salvar" fica desabilitado se campos obrigatórios vazios
- ✅ Fechar modal (X ou Cancelar) funciona

### 4. Teste de Configuração - OpenAI

**Passos:**
1. Abrir configurações
2. Selecionar "OpenAI"
3. Preencher API Key: `sk-test123` (fake para teste de UI)
4. Modelo: `gpt-4o-mini`
5. Salvar

**Verificar:**
- ✅ Modal fecha
- ✅ Header mostra "OpenAI"
- ✅ Recarregar mantém configuração
- ✅ Abrir novamente mostra dados salvos

### 5. Teste de Configuração - Ollama

**Passos:**
1. Abrir configurações
2. Selecionar "Ollama (Local)"
3. Endpoint: `http://localhost:11434`
4. Modelo: `phi3:mini`
5. Salvar

**Verificar:**
- ✅ Campo de API Key não aparece (Ollama não precisa)
- ✅ Endpoint pré-preenchido
- ✅ Configuração salva corretamente

### 6. Teste de Configuração - Azure

**Passos:**
1. Abrir configurações
2. Selecionar "Azure OpenAI"
3. Preencher todos os campos
4. Salvar

**Verificar:**
- ✅ Campos de API Key e Endpoint aparecem
- ✅ Info box mostra dicas sobre Azure

### 7. Teste de Input de Mensagem

**Passos:**
1. Digitar texto no input
2. Pressionar Enter

**Verificar:**
- ✅ Input aceita texto
- ✅ Placeholder desaparece ao digitar
- ✅ Enter envia mensagem (sem backend, vai dar erro - esperado)
- ✅ Shift+Enter cria nova linha
- ✅ Textarea expande ao digitar texto longo
- ✅ Input limpa após enviar

### 8. Teste de Responsividade

**Passos:**
1. Redimensionar janela do browser
2. Testar em diferentes tamanhos

**Verificar:**
- ✅ Mobile (< 640px): Layout adapta
- ✅ Tablet (640-1024px): Interface ajusta
- ✅ Desktop (> 1024px): Layout completo
- ✅ Sem scroll horizontal
- ✅ Botões acessíveis em todas as resoluções

### 9. Teste de Persistência

**Passos:**
1. Configurar provider
2. Fechar navegador
3. Reabrir aplicação

**Verificar:**
- ✅ Configurações mantidas
- ✅ Tema mantido
- ✅ (Se tiver mensagens) Histórico mantido

### 10. Teste de Limpar Histórico

**Nota:** Precisa ter mensagens primeiro (requer backend)

**Passos:**
1. Clicar no ícone de lixeira
2. Confirmar ação

**Verificar:**
- ✅ Confirmação aparece
- ✅ Histórico é limpo
- ✅ Empty state aparece

## 🔌 Testes com Backend (Quando disponível)

### 11. Teste de Envio de Mensagem

**Pré-requisito:** Backend rodando

**Passos:**
1. Configurar provider válido (com API key real)
2. Digitar "Olá, tudo bem?"
3. Enviar

**Verificar:**
- ✅ Mensagem do usuário aparece instantaneamente
- ✅ Dots de loading aparecem
- ✅ Resposta começa a aparecer progressivamente (streaming)
- ✅ Loading desaparece ao terminar
- ✅ Timestamp correto
- ✅ Scroll automático para última mensagem

### 12. Teste de Streaming

**Passos:**
1. Enviar mensagem longa (ex: "Escreva um texto longo sobre IA")
2. Observar resposta

**Verificar:**
- ✅ Texto aparece palavra por palavra
- ✅ Interface não trava
- ✅ Scroll acompanha texto
- ✅ Mensagem completa ao final

### 13. Teste de Erro de API

**Passos:**
1. Configurar API key inválida
2. Enviar mensagem

**Verificar:**
- ✅ Banner de erro aparece
- ✅ Mensagem de erro descritiva
- ✅ Cor vermelha no banner
- ✅ Ícone de alerta
- ✅ Mensagem vazia do assistente é removida

### 14. Teste de Cancelamento

**Passos:**
1. Enviar mensagem longa
2. Clicar em botão de stop durante geração

**Verificar:**
- ✅ Geração para
- ✅ Texto gerado até o momento é mantido
- ✅ Botão volta ao normal

### 15. Teste de Múltiplas Mensagens

**Passos:**
1. Enviar várias mensagens seguidas
2. Observar histórico

**Verificar:**
- ✅ Todas as mensagens aparecem
- ✅ Ordem correta (mais antigas no topo)
- ✅ Alternância visual entre usuário e assistente
- ✅ Timestamps corretos
- ✅ Scroll funciona suavemente

## 🐛 Teste de Edge Cases

### 16. Mensagem Vazia

**Passos:**
1. Tentar enviar mensagem vazia
2. Tentar enviar apenas espaços

**Verificar:**
- ✅ Botão de envio desabilitado
- ✅ Nada acontece ao clicar

### 17. Texto Muito Longo

**Passos:**
1. Digitar texto extremamente longo (> 1000 caracteres)
2. Enviar

**Verificar:**
- ✅ Textarea expande até limite (128px)
- ✅ Scroll aparece no textarea
- ✅ Mensagem é enviada corretamente
- ✅ Renderização correta na lista

### 18. Caracteres Especiais

**Passos:**
1. Enviar mensagem com: `<script>alert('xss')</script>`
2. Enviar emojis: 😀🎉🚀
3. Enviar caracteres especiais: @#$%^&*

**Verificar:**
- ✅ XSS não executa (React escapa automaticamente)
- ✅ Emojis renderizam corretamente
- ✅ Caracteres especiais aparecem normalmente

### 19. Conexão Interrompida

**Passos:**
1. Desligar backend durante geração
2. Observar comportamento

**Verificar:**
- ✅ Erro tratado graciosamente
- ✅ Mensagem de erro clara
- ✅ App não trava

### 20. localStorage Cheio

**Passos:**
1. (Avançado) Simular localStorage cheio
2. Tentar salvar configuração

**Verificar:**
- ✅ Erro é capturado
- ✅ Console log do erro
- ✅ App continua funcionando

## 📱 Testes Mobile

### 21. Teste em Dispositivo Móvel Real

**Dispositivos para testar:**
- iPhone (Safari)
- Android (Chrome)
- iPad (Safari)

**Verificar:**
- ✅ Layout responsivo
- ✅ Touch funciona em todos os botões
- ✅ Modal abre e fecha corretamente
- ✅ Teclado virtual não quebra layout
- ✅ Scroll suave
- ✅ Sem elementos cortados

## 🎨 Testes de UI/UX

### 22. Acessibilidade Básica

**Passos:**
1. Navegar usando apenas Tab
2. Usar leitor de tela (opcional)

**Verificar:**
- ✅ Todos os botões acessíveis via teclado
- ✅ Focus visível
- ✅ Ordem lógica de navegação
- ✅ Labels descritivos

### 23. Performance

**Passos:**
1. Abrir DevTools → Performance
2. Interagir com a aplicação
3. Observar métricas

**Verificar:**
- ✅ Carregamento inicial rápido (< 3s)
- ✅ Interações fluidas (60 FPS)
- ✅ Sem memory leaks
- ✅ Tamanho do bundle razoável

## 🔄 Testes de Build

### 24. Build de Produção

```bash
npm run build
npm start
```

**Verificar:**
- ✅ Build completa sem erros
- ✅ Warnings mínimos
- ✅ Aplicação funciona igual em produção
- ✅ Otimizações aplicadas

### 25. Docker Build

```bash
docker build -t chatbot-frontend .
docker run -p 3000:3000 chatbot-frontend
```

**Verificar:**
- ✅ Build Docker completa
- ✅ Container inicia
- ✅ Aplicação acessível
- ✅ Funcionalidades normais

## ✅ Checklist Final de Testes

Antes de considerar pronto:

- [ ] Todos os testes manuais passam
- [ ] Testes em 3+ navegadores (Chrome, Firefox, Safari)
- [ ] Teste mobile em 2+ dispositivos
- [ ] Teste com backend funcionando
- [ ] Build de produção funciona
- [ ] Docker build funciona
- [ ] Sem erros no console
- [ ] Sem warnings críticos
- [ ] Performance aceitável
- [ ] Documentação completa

## 🚨 Problemas Conhecidos

### Antes do Backend estar Pronto

- ❌ Envio de mensagens resultará em erro (esperado)
- ❌ Configurações não serão validadas no backend
- ⚠️ Streaming não funcionará (aguardando backend)

### Soluções

Para testar **sem backend**, você pode:

1. **Mock do backend** (criar servidor fake com json-server)
2. **Testar apenas UI** (configurações, tema, responsividade)
3. **Aguardar backend** para testes completos

## 📊 Relatório de Testes

Use este template para reportar testes:

```markdown
## Teste: [Nome do Teste]
**Data:** [Data]
**Navegador:** [Chrome/Firefox/Safari]
**Versão:** [Versão do navegador]

### Resultados:
- [ ] Passou
- [ ] Falhou

### Observações:
[Descrever problemas encontrados]

### Screenshots:
[Anexar se aplicável]
```

---

**Pronto para testar!** 🧪

Quando o backend estiver disponível, todos os testes de integração poderão ser executados.
