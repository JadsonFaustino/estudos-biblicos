// Gerenciador de localStorage para rastreamento de progresso
const STORAGE_KEY = 'bible_study_progress';

export const storage = {
    // Obter todas as leituras concluídas
    getReadChapters() {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : {};
    },

    // Verificar se um capítulo específico foi lido
    isChapterRead(book, chapter) {
        const readChapters = this.getReadChapters();
        return readChapters[book]?.includes(parseInt(chapter)) || false;
    },

    // Marcar capítulo como lido
    markAsRead(book, chapter) {
        const readChapters = this.getReadChapters();
        
        if (!readChapters[book]) {
            readChapters[book] = [];
        }
        
        const chapterNum = parseInt(chapter);
        if (!readChapters[book].includes(chapterNum)) {
            readChapters[book].push(chapterNum);
            readChapters[book].sort((a, b) => a - b);
        }
        
        localStorage.setItem(STORAGE_KEY, JSON.stringify(readChapters));
    },

    // Desmarcar capítulo como lido
    markAsUnread(book, chapter) {
        const readChapters = this.getReadChapters();
        
        if (readChapters[book]) {
            const chapterNum = parseInt(chapter);
            readChapters[book] = readChapters[book].filter(ch => ch !== chapterNum);
            
            // Remover livro se não houver mais capítulos lidos
            if (readChapters[book].length === 0) {
                delete readChapters[book];
            }
        }
        
        localStorage.setItem(STORAGE_KEY, JSON.stringify(readChapters));
    },

    // Alternar estado de leitura
    toggleRead(book, chapter) {
        if (this.isChapterRead(book, chapter)) {
            this.markAsUnread(book, chapter);
            return false;
        } else {
            this.markAsRead(book, chapter);
            return true;
        }
    },

    // Obter contagem de capítulos lidos por livro
    getBookProgress(book) {
        const readChapters = this.getReadChapters();
        return readChapters[book]?.length || 0;
    },

    // Calcular progresso total
    getTotalProgress(totalChapters) {
        const readChapters = this.getReadChapters();
        let totalRead = 0;
        
        Object.values(readChapters).forEach(chapters => {
            totalRead += chapters.length;
        });
        
        return totalChapters > 0 ? Math.round((totalRead / totalChapters) * 100) : 0;
    }
};