// Funcionalidade de busca na página de Código Penal
(function() {
  const searchInput = document.getElementById('search-crimes');
  const crimeCards = document.querySelectorAll('.crime-card');
  const categories = document.querySelectorAll('.crime-category');

  if (!searchInput) return;

  // Função de busca
  searchInput.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase().trim();

    let hasVisibleCrimes = false;

    categories.forEach(category => {
      let categoryHasVisible = false;
      const categoryCards = category.querySelectorAll('.crime-card');

      categoryCards.forEach(card => {
        const title = card.querySelector('h4').textContent.toLowerCase();
        const article = card.querySelector('.crime-article').textContent.toLowerCase();
        
        const matches = title.includes(searchTerm) || article.includes(searchTerm);

        if (matches || searchTerm === '') {
          card.classList.remove('hidden');
          categoryHasVisible = true;
          hasVisibleCrimes = true;
        } else {
          card.classList.add('hidden');
        }
      });

      // Esconde a categoria inteira se não tiver crimes visíveis
      if (categoryHasVisible || searchTerm === '') {
        category.style.display = 'block';
      } else {
        category.style.display = 'none';
      }
    });

    // Mostra mensagem se não houver resultados
    let noResultsMsg = document.querySelector('.no-results');
    
    if (!hasVisibleCrimes && searchTerm !== '') {
      if (!noResultsMsg) {
        noResultsMsg = document.createElement('div');
        noResultsMsg.className = 'no-results';
        noResultsMsg.innerHTML = `
          <i class="fa-solid fa-magnifying-glass"></i>
          <h3>Nenhum crime encontrado</h3>
          <p>Tente buscar por outro termo ou artigo</p>
        `;
        document.querySelector('.codigo-section').appendChild(noResultsMsg);
      }
    } else {
      if (noResultsMsg) {
        noResultsMsg.remove();
      }
    }
  });

  // Limpa a busca ao pressionar ESC
  searchInput.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      searchInput.value = '';
      searchInput.dispatchEvent(new Event('input'));
      searchInput.blur();
    }
  });

  // Highlight ao clicar em um crime (opcional)
  crimeCards.forEach(card => {
    card.addEventListener('click', function() {
      // Remove highlight de outros cards
      crimeCards.forEach(c => c.style.outline = 'none');
      
      // Adiciona highlight ao card clicado
      this.style.outline = `2px solid var(--police-yellow)`;
      
      // Remove highlight após 2 segundos
      setTimeout(() => {
        this.style.outline = 'none';
      }, 2000);
    });
  });
})();

