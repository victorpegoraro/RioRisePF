// Scripts para a página de Serviço
document.addEventListener('DOMContentLoaded', () => {
  
  // Elementos
  const qthCards = document.querySelectorAll('.qth-card');
  const regraItems = document.querySelectorAll('.regra-item');

  // Animação de hover nos cards de QTH
  qthCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      const icon = this.querySelector('.qth-icon');
      if(icon) {
        icon.style.transform = 'scale(1.15) rotate(5deg)';
        icon.style.transition = 'transform 0.3s ease';
      }
    });

    card.addEventListener('mouseleave', function() {
      const icon = this.querySelector('.qth-icon');
      if(icon) {
        icon.style.transform = 'scale(1) rotate(0deg)';
      }
    });
  });

  // Animação de hover nos itens de regras
  regraItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
      const icon = this.querySelector('.regra-icon');
      if(icon) {
        icon.style.transform = 'scale(1.1)';
        icon.style.transition = 'transform 0.3s ease';
      }
    });

    item.addEventListener('mouseleave', function() {
      const icon = this.querySelector('.regra-icon');
      if(icon) {
        icon.style.transform = 'scale(1)';
      }
    });
  });

  // Intersection Observer para animações
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if(entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        entry.target.classList.add('animated');
      }
    });
  }, observerOptions);

  // Observa elementos
  qthCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 100}ms`;
    observer.observe(card);
  });

  regraItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';
    item.style.transition = `all 0.5s ease ${index * 100}ms`;
    observer.observe(item);
  });

  // Destacar cargo ao clicar
  const cargoTitles = document.querySelectorAll('.cargo-title');
  cargoTitles.forEach(title => {
    title.style.cursor = 'pointer';
    
    title.addEventListener('click', function() {
      const cargoItem = this.closest('.cargo-item');
      
      // Remove destaque de outros
      document.querySelectorAll('.cargo-item').forEach(item => {
        item.style.background = '';
        item.style.borderRadius = '';
        item.style.padding = '';
      });
      
      // Adiciona destaque temporário
      cargoItem.style.background = 'rgba(255, 209, 102, 0.05)';
      cargoItem.style.borderRadius = '8px';
      cargoItem.style.padding = '12px';
      cargoItem.style.transition = 'all 0.3s ease';
      
      // Remove após 2 segundos
      setTimeout(() => {
        cargoItem.style.background = '';
        cargoItem.style.padding = '';
      }, 2000);
    });
  });

  // Contador de QTHs
  const qthCount = qthCards.length;
  console.log(`Total de QTHs disponíveis: ${qthCount}`);

  // Adiciona tooltip aos badges
  const badges = document.querySelectorAll('.qth-badge');
  badges.forEach(badge => {
    badge.title = 'Categoria do posto de trabalho';
  });

  // Smooth scroll para links internos
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Busca rápida (futuro feature)
  const addSearchFeature = () => {
    // Placeholder para futura funcionalidade de busca
    console.log('Funcionalidade de busca pode ser adicionada aqui');
  };

  // Console log para debug
  console.log('Página de Serviço carregada com sucesso!');
  console.log(`QTHs carregados: ${qthCount}`);
});

