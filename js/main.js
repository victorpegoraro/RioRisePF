// Scripts para a página principal com animações modernas
document.addEventListener('DOMContentLoaded', () => {
  
  // Animação de entrada para cards de regras
  const regraCards = document.querySelectorAll('.regra-card');
  const regraItems = document.querySelectorAll('.regra-item');
  const capituloDivider = document.querySelector('.capitulo-divider');
  
  // Configuração do Intersection Observer com threshold ajustável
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

  // Aplica estado inicial e observa elementos
  const animateElement = (element, delay = 0) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`;
    observer.observe(element);
  };

  // Anima cards de destaque
  regraCards.forEach((card, index) => {
    animateElement(card, index * 100);
  });

  // Anima divisor de capítulo
  if(capituloDivider){
    animateElement(capituloDivider, 200);
  }

  // Anima itens de regras com delay escalonado
  regraItems.forEach((item, index) => {
    animateElement(item, index * 80);
  });

  // Efeito parallax suave no hero
  const hero = document.querySelector('.hero');
  if(hero){
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const heroOffset = scrolled * 0.4;
      hero.style.transform = `translateY(${heroOffset}px)`;
    });
  }

  // Animação de brilho nos badges ao passar o mouse
  const badges = document.querySelectorAll('.badge-sancao');
  badges.forEach(badge => {
    badge.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-3px) scale(1.05)';
    });
    badge.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });

  // Smooth scroll aprimorado para links internos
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
