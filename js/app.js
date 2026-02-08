import { availableBooks } from './config.js';
import { storage } from './storage.js';
import { utils } from './utils.js';

// Estado da aplicação
const state = {
    books: [],
    totalChapters: 0
};

// Inicializar aplicação
async function init() {
    await loadBooksData();
    renderBooks();
    updateProgress();
}

// Carregar dados de todos os livros
async function loadBooksData() {
    const booksData = [];
    let count = 0;

    for (const bookName of availableBooks) {
        const chapters = await utils.getAvailableChapters(bookName);

        if (chapters.length > 0) {
            const readCount = storage.getBookProgress(bookName);

            booksData.push({
                name: bookName,
                chapters: chapters,
                totalChapters: chapters.length,
                readChapters: readCount
            });

            state.totalChapters += chapters.length;
        }
        count += 1;
        updateLoading(Math.round((count / availableBooks.length) * 100));
    }

    state.books = booksData;
}

// Renderizar indicador de carregamento
function updateLoading(progress) {
    const container = document.getElementById('loadingPercent');

    if (container) {
        container.textContent = `Carregando... ${progress}%`;
    }
}

// Renderizar lista de livros
function renderBooks() {
    const container = document.getElementById('booksGrid');
    container.innerHTML = '';

    state.books.forEach((book, index) => {
        const bookCard = createBookCard(book, index);
        container.appendChild(bookCard);
    });
}

// Criar card de livro
function createBookCard(book, index) {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.style.animationDelay = `${index * 0.1}s`;

    const progress = book.totalChapters > 0
        ? Math.round((book.readChapters / book.totalChapters) * 100)
        : 0;

    card.innerHTML = `
        <div class="book-header" data-book="${book.name}">
            <div>
                <h2 class="book-name">${book.name}</h2>
                <div class="book-stats">
                    <span class="stat">
                        <span>📖</span>
                        <span>${book.readChapters}/${book.totalChapters}</span>
                    </span>
                    <span class="stat">
                        <span>📊</span>
                        <span>${progress}%</span>
                    </span>
                </div>
            </div>
            <svg class="dropdown-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </div>
        <div class="chapters-dropdown">
            <div class="chapters-list">
                ${createChaptersList(book)}
            </div>
        </div>
    `;

    // Event listener para toggle do dropdown
    const header = card.querySelector('.book-header');
    header.addEventListener('click', () => {
        // Fechar outros dropdowns
        document.querySelectorAll('.book-card.active').forEach(activeCard => {
            if (activeCard !== card) {
                activeCard.classList.remove('active');
            }
        });

        // Toggle do dropdown atual
        card.classList.toggle('active');
    });

    return card;
}

// Criar lista de capítulos
function createChaptersList(book) {
    return book.chapters.map(chapterNum => {
        const isRead = storage.isChapterRead(book.name, chapterNum);
        const readClass = isRead ? 'read' : '';

        return `
            <a href="reading.html?book=${encodeURIComponent(book.name)}&chapter=${chapterNum}" 
               class="chapter-link ${readClass}"
               data-book="${book.name}"
               data-chapter="${chapterNum}">
                ${chapterNum}
            </a>
        `;
    }).join('');
}

// Atualizar indicador de progresso
function updateProgress() {
    const progress = storage.getTotalProgress(state.totalChapters);
    const progressElement = document.getElementById('progressValue');

    if (progressElement) {
        progressElement.textContent = `${progress}%`;
    }
}

// Inicializar quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}