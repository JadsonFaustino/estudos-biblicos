# 📖 Estudos Bíblicos

Um projeto web elegante e responsivo para estudos bíblicos, permitindo leitura organizada e reflexão sobre as Escrituras.

## 🌟 Características

- ✨ Interface elegante com design editorial/contemplativo
- 📱 Totalmente responsivo (mobile-first)
- 💾 Sistema de progresso com localStorage
- 🎨 Animações suaves e transições
- 📊 Indicador de progresso de leitura
- ✅ Sistema de marcação de capítulos lidos
- 🎯 Navegação intuitiva por livros e capítulos

## 📁 Estrutura do Projeto

```
bible-study/
│
├── index.html              # Página inicial
├── reading.html            # Página de leitura
│
├── css/
│   └── styles.css          # Estilos globais
│
├── js/
│   ├── app.js              # Lógica da página inicial
│   ├── reading.js          # Lógica da página de leitura
│   ├── config.js           # Configurações e lista de livros
│   ├── storage.js          # Gerenciamento de localStorage
│   └── utils.js            # Funções utilitárias
│
└── collection/             # Diretório de conteúdo bíblico
    ├── Gênesis/
    │   ├── 1.js
    │   ├── 2.js
    │   └── 3.js
    ├── João/
    │   └── 1.js
    └── Atos dos Apóstolos/
        └── 1.js
```

## 🚀 Como Usar

### 1. Estrutura de Dados dos Capítulos

Cada capítulo é um arquivo JavaScript no formato:

```javascript
export default {
    "book": "Nome do Livro",
    "chapter": "1",
    "banner": "URL_da_imagem",
    "reading": [
        "Versículo 1...",
        "Versículo 2...",
        // ...
    ],
    "reflection": [
        "Ponto de reflexão 1...",
        "Ponto de reflexão 2...",
        // ...
    ]
}
```

### 2. Adicionar Novo Livro

1. Crie uma pasta com o nome do livro em `/collection/`
2. Adicione o nome do livro em `js/config.js` na array `availableBooks`
3. Crie arquivos numerados (1.js, 2.js, etc.) para cada capítulo

### 3. Adicionar Novo Capítulo

1. Crie um arquivo numerado na pasta do livro (ex: `15.js`)
2. Siga o formato de dados mostrado acima
3. O sistema detectará automaticamente o novo capítulo

## 🎨 Personalização

### Cores

Edite as variáveis CSS em `css/styles.css`:

```css
:root {
    --color-primary: #2c1810;
    --color-secondary: #8b6f47;
    --color-accent: #c19a6b;
    /* ... */
}
```

### Fontes

O projeto usa:
- **Playfair Display** - Títulos
- **Crimson Pro** - Corpo do texto

Para alterar, edite as importações do Google Fonts no HTML e as variáveis CSS.

## 💾 Sistema de Progresso

O progresso de leitura é salvo automaticamente no localStorage do navegador:

- ✅ Capítulos lidos são marcados visualmente
- 📊 Progresso total é calculado automaticamente
- 🔄 Sincronização automática entre páginas
- 💚 Persistência entre sessões

## 📱 Responsividade

O design se adapta a diferentes tamanhos de tela:

- **Desktop**: Grade de 3-4 colunas
- **Tablet**: Grade de 2 colunas
- **Mobile**: 1 coluna, interface otimizada

## 🌐 Navegação

1. **Página Inicial**: Lista todos os livros disponíveis
2. **Clique no livro**: Expande dropdown com capítulos
3. **Clique no capítulo**: Vai para página de leitura
4. **Marcar como lido**: Botão na página de leitura
5. **Voltar**: Retorna à página inicial

## 🔧 Tecnologias

- HTML5
- CSS3 (Grid, Flexbox, Animations)
- JavaScript ES6+ (Modules)
- localStorage API
- Google Fonts

## 📝 Exemplo de Uso

```javascript
// Verificar se um capítulo foi lido
import { storage } from './js/storage.js';
const isRead = storage.isChapterRead('Gênesis', '1');

// Marcar capítulo como lido
storage.markAsRead('Gênesis', '1');

// Obter progresso total
const progress = storage.getTotalProgress(totalChapters);
```

## 🎯 Recursos Futuros

- [ ] Modo escuro
- [ ] Busca por versículos
- [ ] Notas pessoais
- [ ] Compartilhamento de reflexões
- [ ] Planos de leitura
- [ ] Estatísticas detalhadas

## 📄 Licença

Este projeto é livre para uso pessoal e educacional.

## 👥 Contribuindo

Sinta-se à vontade para contribuir com:
- Novos capítulos
- Melhorias no design
- Correções de bugs
- Novas funcionalidades

---

**Desenvolvido com ❤️ para estudo das Escrituras**