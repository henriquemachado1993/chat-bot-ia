# Sincronização de Configuração entre Frontend e Backend

## Visão Geral

O sistema de configuração agora está totalmente sincronizado entre o frontend e o backend, seguindo a arquitetura definida no backend.

## Arquitetura

### Backend (C# / ASP.NET Core)

**Modelo de Dados:**
```csharp
public class AIConfig
{
    public string Provider { get; set; }  // "openai" | "azure" | "ollama"
    public string ApiKey { get; set; }
    public string Endpoint { get; set; }
    public string Model { get; set; }
}
```

**Endpoints:**
- `GET /api/config` - Retorna a configuração salva
- `POST /api/config` - Salva a configuração e invalida o cache de clientes

**Armazenamento:**
- Arquivo JSON em `%APPDATA%/ChatBotApi/ai-config.json` (Windows)

### Frontend (TypeScript / Next.js)

**Modelo de Dados:**
```typescript
export interface AIConfig {
  provider: AIProvider;  // "openai" | "azure" | "ollama"
  apiKey: string;
  endpoint: string;
  model: string;
}
```

**Camadas de Armazenamento:**
1. **Backend** - Fonte principal de verdade
2. **localStorage** - Cache local para acesso offline

## Fluxo de Dados

### 1. Carregamento de Configuração (useConfig)

```
Inicialização
    ↓
Tenta carregar do backend (GET /api/config)
    ↓
    ├─ ✅ Sucesso → Usa configuração do backend
    │              └─ Sincroniza com localStorage (cache)
    │
    └─ ❌ Erro → Fallback para localStorage
                 └─ Se não existir → Usa configuração padrão
```

### 2. Salvamento de Configuração (saveConfig)

```
Usuário salva configuração no modal
    ↓
Envia para backend (POST /api/config)
    ↓
    ├─ ✅ Sucesso → Atualiza estado React
    │              └─ Sincroniza com localStorage
    │              └─ Fecha modal
    │
    └─ ❌ Erro → Salva apenas localmente (fallback)
                 └─ Mostra mensagem de erro
                 └─ Mantém modal aberto
```

### 3. Uso durante Chat (sendMessage)

```
Usuário envia mensagem
    ↓
Pega configuração do estado React
    ↓
Envia para backend via POST /api/chat
{
  messages: [...],
  config: { provider, apiKey, endpoint, model }
}
```

## Conversão de Nomenclatura

O ASP.NET Core automaticamente converte entre PascalCase (C#) e camelCase (JSON):

**Backend (C#):**
- `Provider`, `ApiKey`, `Endpoint`, `Model`

**JSON (API):**
- `provider`, `apiKey`, `endpoint`, `model`

**Frontend (TypeScript):**
- `provider`, `apiKey`, `endpoint`, `model`

## Benefícios da Arquitetura

1. **Persistência Confiável**: Configuração salva no servidor
2. **Sincronização Automática**: Mudanças refletidas em todas as instâncias
3. **Cache Inteligente**: localStorage para acesso offline
4. **Fallback Robusto**: Sistema funciona mesmo se o backend estiver offline
5. **Validação Centralizada**: Backend valida configuração antes de salvar
6. **Cache Invalidation**: Backend invalida cache de clientes quando configuração muda

## Componentes Modificados

### `hooks/useConfig.ts`
- ✅ Carrega configuração do backend ao inicializar
- ✅ Salva configuração no backend ao alterar
- ✅ Usa localStorage como cache/fallback
- ✅ Funções `saveConfig`, `updateProvider`, `updateField` agora são assíncronas

### `components/ConfigModal.tsx`
- ✅ Trata salvamento assíncrono
- ✅ Exibe estado de carregamento durante salvamento
- ✅ Mostra mensagem de erro se falhar
- ✅ Mantém modal aberto em caso de erro

### `utils/api.ts`
- ✅ Já tinha funções `saveConfig` e `loadConfig` implementadas
- ✅ Agora são efetivamente utilizadas pelo frontend

## Exemplo de Uso

```typescript
// Hook personalizado
const { config, saveConfig, isConfigValid } = useConfig();

// Salvar configuração
const newConfig: AIConfig = {
  provider: 'openai',
  apiKey: 'sk-...',
  endpoint: 'https://api.openai.com/v1',
  model: 'gpt-4o-mini'
};

try {
  await saveConfig(newConfig);
  console.log('✅ Configuração salva com sucesso!');
} catch (error) {
  console.error('❌ Erro ao salvar:', error);
  // Configuração foi salva localmente como fallback
}
```

## Tratamento de Erros

### Cenário 1: Backend Offline na Inicialização
- Frontend carrega do localStorage
- Usuário pode continuar usando com última configuração conhecida

### Cenário 2: Backend Offline ao Salvar
- Frontend salva no localStorage como fallback
- Mostra mensagem de aviso ao usuário
- Configuração será usada apenas localmente

### Cenário 3: Configuração Inválida
- Backend valida e retorna erro 400
- Frontend mostra mensagem específica
- Modal permanece aberto para correção

## Próximos Passos Recomendados

1. **Retry Logic**: Implementar retry automático em caso de falha temporária
2. **Sincronização em Background**: Tentar sincronizar configuração local quando backend voltar
3. **Indicador de Status**: Mostrar se configuração está sincronizada ou apenas local
4. **Histórico de Configurações**: Permitir reverter para configurações anteriores
