// Utilitários para descobrir capítulos disponíveis
export const utils = {
    // Obter lista de capítulos disponíveis para um livro
    async getAvailableChapters(bookName) {
        const chapters = [];
        let chapterNum = 1;
        
        // Tenta carregar capítulos sequencialmente até falhar
        while (true) {
            try {
                const module = await import(`../collection/${bookName}/${chapterNum}.js`);
                if (module.default) {
                    chapters.push(chapterNum);
                    chapterNum++;
                } else {
                    break;
                }
            } catch (error) {
                // Capítulo não encontrado, parar de procurar
                break;
            }
        }
        
        return chapters;
    },

    // Carregar dados de um capítulo específico
    async loadChapterData(bookName, chapterNum) {
        try {
            const module = await import(`../collection/${bookName}/${chapterNum}.js`);
            return module.default;
        } catch (error) {
            console.error(`Erro ao carregar capítulo ${chapterNum} de ${bookName}:`, error);
            return null;
        }
    },

    // Normalizar nome do livro para uso em URLs e caminhos
    normalizeBookName(bookName) {
        return bookName.replace(/\s+/g, '-');
    },

    // Denormalizar nome do livro (de URL para nome original)
    denormalizeBookName(normalizedName) {
        return normalizedName.replace(/-/g, ' ');
    }
};