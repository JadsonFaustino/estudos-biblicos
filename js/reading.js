import { storage } from './storage.js';
import { utils } from './utils.js';

// Estado da página
const state = {
    book: null,
    chapter: null,
    data: null
};

// Inicializar página de leitura
async function init() {
    // Obter parâmetros da URL
    const params = new URLSearchParams(window.location.search);
    state.book = params.get('book');
    state.chapter = params.get('chapter');

    if (!state.book || !state.chapter) {
        showError('Parâmetros inválidos. Retornando à página inicial...');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
        return;
    }

    // Carregar dados do capítulo
    await loadChapterData();

    // Renderizar conteúdo
    if (state.data) {
        renderChapter();
        setupReadToggle();
    } else {
        showError('Capítulo não encontrado. Retornando à página inicial...');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }
}

// Carregar dados do capítulo
async function loadChapterData() {
    state.data = await utils.loadChapterData(state.book, state.chapter);
}

// Renderizar capítulo
function renderChapter() {
    const { book, chapter, banner, reading, reflection, sources, author } = state.data;

    // Título do capítulo
    const titleElement = document.getElementById('chapterTitle');
    if (titleElement) {
        titleElement.textContent = `${book} - Capítulo ${chapter}`;
    }

    // Banner
    renderBanner(banner);

    // Versículos
    renderVerses(reading);

    // Reflexões
    renderReflections(reflection);

    // Fontes
    renderSources(sources);

    // Autor
    renderAuthor(author);

    // Atualizar título da página
    document.title = `${book} ${chapter} - Estudos Bíblicos`;
}

// Renderizar banner
function renderBanner(bannerUrl) {
    const bannerContainer = document.getElementById('chapterBanner');

    if (bannerUrl && bannerContainer) {
        bannerContainer.innerHTML = `<img src="${bannerUrl}" alt="Banner do capítulo" loading="lazy">`;
    } else if (bannerContainer) {
        bannerContainer.style.display = 'none';
    }
}

// Renderizar versículos
function renderVerses(verses) {
    const container = document.getElementById('versesContainer');

    if (!container || !verses || verses.length === 0) {
        if (container) {
            container.innerHTML = '<p>Nenhum versículo disponível.</p>';
        }
        return;
    }

    container.innerHTML = verses.map((verseText, index) => {
        const verseNumber = index + 1;
        return `
            <div class="verse" style="--verse-index: ${index}">
                <span class="verse-number">${verseNumber}</span>
                <span class="verse-text">${verseText}</span>
            </div>
        `;
    }).join('');
}

// Renderizar reflexões
function renderReflections(reflections) {
    const container = document.getElementById('reflectionContainer');

    if (!container || !reflections || reflections.length === 0) {
        if (container) {
            container.innerHTML = '<p>Nenhuma reflexão disponível.</p>';
        }
        return;
    }

    container.innerHTML = reflections.map((text, index) => {
        return `
            <div class="reflection-point" style="--reflection-index: ${index}">
                ${text}
            </div>
        `;
    }).join('');
}

// Renderizar fontes
function renderSources(sources) {
    const container = document.getElementById('sourcesList');

    if (!container || !sources || sources.length === 0) {
        if (container) {
            container.innerHTML = '<p>Nenhuma fonte disponível.</p>';
        }
        return;
    }

    container.innerHTML = sources.map(source => {
        // Verificar se é um link
        if (source.startsWith('http://') || source.startsWith('https://')) {
            return `<li><a href="${source}" target="_blank" rel="noopener">${source}</a></li>`;
        }
        // Caso contrário, apenas texto
        return `<li>${source}</li>`;
    }).join('');
}

// Renderizar autor
function renderAuthor(author) {
    const container = document.getElementById('authorName');

    if (author && container) {
        container.textContent = `${author}`;
    } else if (container) {
        container.style.display = 'none';
    }
}

// Configurar botão de marcar como lido
function setupReadToggle() {
    const toggleBtn = document.getElementById('readToggle');

    if (!toggleBtn) return;

    // Verificar estado inicial
    const isRead = storage.isChapterRead(state.book, state.chapter);
    updateToggleButton(toggleBtn, isRead);

    // Event listener
    toggleBtn.addEventListener('click', () => {
        const newState = storage.toggleRead(state.book, state.chapter);
        updateToggleButton(toggleBtn, newState);

        // Feedback visual
        toggleBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            toggleBtn.style.transform = '';
        }, 150);
    });
}

// Atualizar estado visual do botão
function updateToggleButton(button, isRead) {
    if (isRead) {
        button.classList.add('read');
    } else {
        button.classList.remove('read');
    }
}

// Mostrar mensagem de erro
function showError(message) {
    const content = document.querySelector('.reading-content');
    if (content) {
        content.innerHTML = `
            <div style="text-align: center; padding: 4rem 2rem;">
                <h2 style="color: var(--color-primary); margin-bottom: 1rem;">⚠️ Erro</h2>
                <p style="color: var(--color-text-light);">${message}</p>
            </div>
        `;
    }
}

// Inicializar quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}