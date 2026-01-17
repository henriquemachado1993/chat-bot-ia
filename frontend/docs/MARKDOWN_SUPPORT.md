# 📝 Suporte a Markdown no Chatbot

## Visão Geral

O chatbot agora suporta formatação completa de Markdown nas respostas do assistente, incluindo:
- ✅ Código inline e blocos de código com syntax highlighting
- ✅ Listas ordenadas e não ordenadas
- ✅ Títulos (H1, H2, H3)
- ✅ Links
- ✅ Citações (blockquotes)
- ✅ Tabelas
- ✅ Texto em negrito, itálico, tachado
- ✅ Separadores horizontais
- ✅ GitHub Flavored Markdown (GFM)

## Exemplos de Uso

### 1. Código Inline

**Input (assistente):**
```
Para declarar uma variável em JavaScript, use `const nome = "valor";`
```

**Output:**
Para declarar uma variável em JavaScript, use `const nome = "valor";`

---

### 2. Blocos de Código

**Input (assistente):**
````markdown
Aqui está um exemplo em Python:

```python
def hello_world():
    print("Olá, mundo!")
    return True
```
````

**Output:**
Aqui está um exemplo em Python:

```python
def hello_world():
    print("Olá, mundo!")
    return True
```

---

### 3. Linguagens Suportadas

O syntax highlighting suporta várias linguagens:

- `javascript` / `js`
- `typescript` / `ts`
- `python` / `py`
- `java`
- `csharp` / `cs`
- `cpp` / `c++`
- `go`
- `rust`
- `php`
- `ruby`
- `sql`
- `bash` / `shell`
- `json`
- `yaml`
- `markdown` / `md`
- `html`
- `css`
- E muitas outras...

---

### 4. Listas

**Input (assistente):**
```markdown
Passos para criar uma API:

1. Instalar dependências
2. Configurar servidor
3. Criar rotas
4. Testar endpoints

Recursos necessários:
- Node.js
- Express
- Banco de dados
```

**Output:**

Passos para criar uma API:

1. Instalar dependências
2. Configurar servidor
3. Criar rotas
4. Testar endpoints

Recursos necessários:
- Node.js
- Express
- Banco de dados

---

### 5. Títulos

**Input (assistente):**
```markdown
# Título Principal

## Seção 1

Conteúdo da seção 1.

### Subseção 1.1

Conteúdo da subseção.
```

---

### 6. Formatação de Texto

**Input (assistente):**
```markdown
Você pode usar **negrito**, *itálico*, ***negrito e itálico***, ~~tachado~~, e até mesmo combinar com `código`.
```

**Output:**

Você pode usar **negrito**, *itálico*, ***negrito e itálico***, ~~tachado~~, e até mesmo combinar com `código`.

---

### 7. Links

**Input (assistente):**
```markdown
Veja a documentação oficial do [React](https://react.dev/) para mais informações.
```

**Output:**

Veja a documentação oficial do [React](https://react.dev/) para mais informações.

*(Links abrem em nova aba automaticamente)*

---

### 8. Citações (Blockquotes)

**Input (assistente):**
```markdown
Como disse Albert Einstein:

> A imaginação é mais importante que o conhecimento.
```

**Output:**

Como disse Albert Einstein:

> A imaginação é mais importante que o conhecimento.

---

### 9. Tabelas

**Input (assistente):**
```markdown
| Linguagem | Tipo       | Popularidade |
|-----------|------------|--------------|
| Python    | Dinâmica   | ⭐⭐⭐⭐⭐     |
| TypeScript| Tipada     | ⭐⭐⭐⭐      |
| Go        | Compilada  | ⭐⭐⭐       |
```

**Output:**

| Linguagem | Tipo       | Popularidade |
|-----------|------------|--------------|
| Python    | Dinâmica   | ⭐⭐⭐⭐⭐     |
| TypeScript| Tipada     | ⭐⭐⭐⭐      |
| Go        | Compilada  | ⭐⭐⭐       |

---

### 10. Separadores

**Input (assistente):**
```markdown
Parte 1

---

Parte 2
```

---

## Dicas para o Assistente

### Como gerar respostas bem formatadas:

1. **Use blocos de código para exemplos:**
   ```markdown
   ```linguagem
   código aqui
   ```
   ```

2. **Estruture com títulos:**
   - Use `##` para seções principais
   - Use `###` para subseções

3. **Organize listas:**
   - Use `-` ou `*` para listas não ordenadas
   - Use `1.`, `2.`, etc. para listas ordenadas

4. **Destaque conceitos importantes:**
   - Use `**negrito**` para termos chave
   - Use `código inline` para comandos, variáveis, funções

5. **Quebre explicações longas:**
   - Use parágrafos curtos
   - Use listas quando possível
   - Use separadores (`---`) entre seções

---

## Implementação Técnica

### Bibliotecas Utilizadas

```json
{
  "react-markdown": "^9.x",
  "remark-gfm": "^4.x",
  "rehype-highlight": "^7.x",
  "rehype-raw": "^7.x",
  "highlight.js": "^11.x"
}
```

### Componente Principal

O componente `MarkdownRenderer` é responsável por:
- Converter Markdown em HTML
- Aplicar syntax highlighting
- Personalizar estilos de cada elemento
- Garantir segurança (sanitização)

### Estilos

Os estilos estão definidos em:
- `app/globals.css` - Estilos base e tema
- `components/MarkdownRenderer.tsx` - Estilos inline customizados

---

## Personalização

### Adicionar nova linguagem ao highlight

Edite `components/MarkdownRenderer.tsx` e importe a linguagem:

```typescript
import 'highlight.js/lib/languages/rust';
```

### Alterar tema de syntax highlighting

Edite `app/globals.css`:

```css
/* Alterar de github-dark para outro tema */
@import 'highlight.js/styles/monokai.css';
```

Temas disponíveis:
- `github-dark.css` (atual)
- `monokai.css`
- `atom-one-dark.css`
- `dracula.css`
- `vs2015.css`
- E muitos outros...

### Customizar componentes Markdown

Edite o objeto `components` em `MarkdownRenderer.tsx`:

```typescript
components={{
  code({ ... }) { /* customização */ },
  a({ ... }) { /* customização */ },
  // ... outros componentes
}}
```

---

## Limitações

1. **Mensagens do usuário não têm formatação**
   - Apenas texto simples é exibido
   - Mantém legibilidade e simplicidade

2. **HTML direto é sanitizado**
   - Por segurança, HTML perigoso é removido
   - Use sempre sintaxe Markdown

3. **Emojis**
   - Suportados via Unicode (✅, 🚀, 💡)
   - Não requer plugin especial

---

## Exemplos de Perguntas que Geram Respostas Formatadas

1. **"Como criar uma função em Python?"**
   - Resposta com bloco de código Python

2. **"Explique o conceito de closures em JavaScript"**
   - Resposta com explicação + exemplos de código

3. **"Liste os principais comandos Git"**
   - Resposta com lista formatada + código inline

4. **"Compare React vs Vue"**
   - Resposta com tabela comparativa

5. **"Tutorial de TypeScript para iniciantes"**
   - Resposta com títulos, listas e múltiplos exemplos

---

## Troubleshooting

### Código não está com highlight

1. Verifique se a linguagem está especificada:
   ````markdown
   ```javascript  ← correto
   código aqui
   ```
   ````

2. Verifique se o tema foi importado em `globals.css`

### Estilos não aparecem

1. Limpe o cache do Next.js:
   ```bash
   rm -rf .next
   npm run dev
   ```

2. Verifique se não há conflitos de CSS

### Links não abrem

- Links devem ter protocolo: `https://...`
- Todos os links abrem em nova aba por padrão

---

## Performance

O componente `MarkdownRenderer`:
- ✅ Renderiza de forma eficiente
- ✅ Usa memoização quando possível
- ✅ Carrega estilos de forma assíncrona
- ✅ Não bloqueia a UI durante streaming

---

## Segurança

- ✅ HTML perigoso é sanitizado
- ✅ Scripts não são executados
- ✅ Links externos têm `rel="noopener noreferrer"`
- ✅ Apenas Markdown seguro é renderizado

---

## Contribuindo

Para adicionar novos recursos de formatação:

1. Adicione o plugin em `remarkPlugins` ou `rehypePlugins`
2. Customize o componente em `components`
3. Adicione estilos em `globals.css`
4. Documente aqui

---

**Aproveite o poder do Markdown para respostas mais claras e organizadas! 🚀**
