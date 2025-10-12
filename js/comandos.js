// Funcionalidade de busca na página de Comandos
(function() {
  const searchInput = document.getElementById('search-comandos');
  const comandoCards = document.querySelectorAll('.comando-card');
  const categories = document.querySelectorAll('.comando-category');

  if (!searchInput) return;

  // Função de busca
  searchInput.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase().trim();

    let hasVisibleComandos = false;

    categories.forEach(category => {
      let categoryHasVisible = false;
      const categoryCards = category.querySelectorAll('.comando-card');

      categoryCards.forEach(card => {
        const syntax = card.querySelector('.comando-syntax').textContent.toLowerCase();
        const desc = card.querySelector('.comando-desc').textContent.toLowerCase();
        const example = card.querySelector('.comando-example code')?.textContent.toLowerCase() || '';
        
        const matches = syntax.includes(searchTerm) || 
                       desc.includes(searchTerm) || 
                       example.includes(searchTerm);

        if (matches || searchTerm === '') {
          card.classList.remove('hidden');
          categoryHasVisible = true;
          hasVisibleComandos = true;
        } else {
          card.classList.add('hidden');
        }
      });

      // Esconde a categoria inteira se não tiver comandos visíveis
      if (categoryHasVisible || searchTerm === '') {
        category.style.display = 'block';
      } else {
        category.style.display = 'none';
      }
    });

    // Mostra mensagem se não houver resultados
    let noResultsMsg = document.querySelector('.no-results');
    
    if (!hasVisibleComandos && searchTerm !== '') {
      if (!noResultsMsg) {
        noResultsMsg = document.createElement('div');
        noResultsMsg.className = 'no-results';
        noResultsMsg.innerHTML = `
          <i class="fa-solid fa-terminal"></i>
          <h3>Nenhum comando encontrado</h3>
          <p>Tente buscar por outro termo</p>
        `;
        document.querySelector('.comandos-section').appendChild(noResultsMsg);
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

  // Highlight ao clicar em um comando
  comandoCards.forEach(card => {
    card.addEventListener('click', function() {
      // Remove highlight de outros cards
      comandoCards.forEach(c => c.style.outline = 'none');
      
      // Adiciona highlight ao card clicado
      this.style.outline = `2px solid var(--police-yellow)`;
      
      // Copia comando para clipboard
      const syntax = this.querySelector('.comando-syntax').textContent;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(syntax).then(() => {
          // Feedback visual
          const originalText = this.querySelector('.comando-syntax').textContent;
          this.querySelector('.comando-syntax').textContent = '✓ Copiado!';
          setTimeout(() => {
            this.querySelector('.comando-syntax').textContent = originalText;
          }, 1500);
        });
      }
      
      // Remove highlight após 3 segundos
      setTimeout(() => {
        this.style.outline = 'none';
      }, 3000);
    });
  });

  // Tooltip para indicar que pode copiar
  comandoCards.forEach(card => {
    card.style.cursor = 'pointer';
    card.title = 'Clique para copiar o comando';
  });
})();

