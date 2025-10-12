// Scripts para a página de equipamentos com animações modernas
document.addEventListener('DOMContentLoaded', () => {
  
  // Elementos
  const equipCards = document.querySelectorAll('.equip-card');
  const equipItems = document.querySelectorAll('.equip-list li');
  const alertBox = document.querySelector('.alert-box');

  // Configuração do Intersection Observer
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if(entry.isIntersecting){
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        entry.target.classList.add('animated');
      }
    });
  }, observerOptions);

  // Anima cards com delay escalonado
  equipCards.forEach((card, index) => {
    // Remove animação CSS inicial se existir
    card.style.animation = 'none';
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 100}ms`;
    observer.observe(card);
  });

  // Anima alert box
  if(alertBox){
    alertBox.style.opacity = '0';
    alertBox.style.transform = 'translateY(20px)';
    alertBox.style.transition = 'all 0.6s ease';
    observer.observe(alertBox);
  }

  // Highlight ao passar o mouse nos itens
  equipItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
      const icon = this.querySelector('.equip-icon');
      if(icon){
        icon.style.transform = 'scale(1.2) rotate(5deg)';
        icon.style.transition = 'transform 0.3s ease';
      }
    });

    item.addEventListener('mouseleave', function() {
      const icon = this.querySelector('.equip-icon');
      if(icon){
        icon.style.transform = 'scale(1) rotate(0deg)';
      }
    });
  });

  // Efeito de pulso nos badges de rank ao passar mouse no card
  equipCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      const badge = this.querySelector('.rank-badge');
      if(badge){
        badge.style.transform = 'scale(1.05)';
        badge.style.transition = 'transform 0.3s ease';
      }
    });

    card.addEventListener('mouseleave', function() {
      const badge = this.querySelector('.rank-badge');
      if(badge){
        badge.style.transform = 'scale(1)';
      }
    });

    // Click no card para destacar
    card.addEventListener('click', function() {
      // Remove destaque de outros cards
      equipCards.forEach(c => {
        c.style.outline = 'none';
      });

      // Adiciona destaque ao card clicado
      this.style.outline = '2px solid var(--police-yellow)';
      this.style.outlineOffset = '4px';

      // Remove destaque após 2 segundos
      setTimeout(() => {
        this.style.outline = 'none';
      }, 2000);
    });
  });

  // Contador de equipamentos por card
  equipCards.forEach(card => {
    const list = card.querySelector('.equip-list');
    if(list){
      const count = list.querySelectorAll('li').length;
      const header = card.querySelector('.card-header h3');
      if(header && count > 0){
        const countBadge = document.createElement('span');
        countBadge.className = 'equip-count';
        countBadge.textContent = `${count} itens`;
        countBadge.style.cssText = `
          display: inline-block;
          margin-left: 10px;
          padding: 4px 10px;
          background: rgba(255, 209, 102, 0.15);
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          color: var(--police-yellow);
        `;
        header.appendChild(countBadge);
      }
    }
  });

  // Smooth scroll para âncoras
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});
