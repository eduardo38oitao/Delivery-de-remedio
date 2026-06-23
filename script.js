document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. FILTRO DE BUSCA EM TEMPO REAL
    // ==========================================
    const searchInput = document.getElementById('search-input');
    const cards = document.querySelectorAll('.card');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();

            cards.forEach(card => {
                // Captura o texto do título (h3) e da descrição (p) de cada card
                const titleText = card.querySelector('h3').textContent.toLowerCase();
                const descText = card.querySelector('p').textContent.toLowerCase();

                // Verifica se o termo digitado está no título ou na descrição
                if (titleText.includes(searchTerm) || descText.includes(searchTerm)) {
                    card.style.display = 'block'; // Mostra o card
                } else {
                    card.style.display = 'none';  // Esconde o card
                }
            });
        });
    }

    // ==========================================
    // 2. CLIQUE NAS CATEGORIAS
    // ==========================================
    cards.forEach(card => {
        // Muda o cursor para indicar que o card é clicável
        card.style.cursor = 'pointer';
        
        card.addEventListener('click', () => {
            const categoriaNome = card.querySelector('h3').textContent.trim();
            alert(`Você abriu a categoria: ${categoriaNome}`);
            // Aqui você poderia redirecionar o usuário ou abrir uma lista de produtos
        });
    });

    // ==========================================
    // 3. BOTÃO "ENVIAR RECEITA MÉDICA"
    // ==========================================
    const actionBtn = document.querySelector('.action-btn');
    
    if (actionBtn) {
        actionBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Evita que a página recarregue/suba ao topo
            
            // Simulação de envio de arquivo
            alert('Funcionalidade de envio acionada! Em breve você poderá anexar uma foto ou PDF da sua receita médica.');
        });
    }
});