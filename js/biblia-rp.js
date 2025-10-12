// Scripts para a página de Bíblia RP
document.addEventListener('DOMContentLoaded', () => {
  
  // Elementos
  const iframe = document.querySelector('.scribd_iframe_embed');
  const tipCards = document.querySelectorAll('.tip-card');
  const documentContainer = document.querySelector('.document-container');

  // Ajusta altura do iframe automaticamente
  if(iframe && iframe.dataset.autoHeight === 'true') {
    const adjustIframeHeight = () => {
      const aspectRatio = parseFloat(iframe.dataset.aspectRatio) || 0.7;
      const width = iframe.offsetWidth;
      const height = Math.max(width * aspectRatio, 600);
      iframe.style.height = `${height}px`;
    };

    // Ajusta na carga e ao redimensionar
    adjustIframeHeight();
    window.addEventListener('resize', adjustIframeHeight);
  }

  // Animação de hover nos cards de dicas
  tipCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      const icon = this.querySelector('.tip-icon');
      if(icon) {
        icon.style.transform = 'scale(1.15) rotate(5deg)';
        icon.style.transition = 'transform 0.3s ease';
      }
    });

    card.addEventListener('mouseleave', function() {
      const icon = this.querySelector('.tip-icon');
      if(icon) {
        icon.style.transform = 'scale(1) rotate(0deg)';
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
  if(documentContainer) {
    documentContainer.style.opacity = '0';
    documentContainer.style.transform = 'translateY(30px)';
    documentContainer.style.transition = 'all 0.6s ease';
    observer.observe(documentContainer);
  }

  tipCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 100}ms`;
    observer.observe(card);
  });

  // Loading indicator para o iframe
  if(iframe) {
    const loadingIndicator = document.createElement('div');
    loadingIndicator.className = 'iframe-loading';
    loadingIndicator.innerHTML = `
      <div style="
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        text-align: center;
        color: var(--muted);
      ">
        <i class="fa-solid fa-spinner fa-spin" style="font-size: 32px; margin-bottom: 12px;"></i>
        <p>Carregando documento...</p>
      </div>
    `;
    loadingIndicator.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(255, 255, 255, 0.95);
      z-index: 10;
      transition: opacity 0.3s ease;
    `;

    const embedContainer = iframe.parentElement;
    embedContainer.style.position = 'relative';
    embedContainer.appendChild(loadingIndicator);

    iframe.addEventListener('load', () => {
      setTimeout(() => {
        loadingIndicator.style.opacity = '0';
        setTimeout(() => loadingIndicator.remove(), 300);
      }, 500);
    });
  }

  // Smooth scroll para links externos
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

  // Analytics para o link externo (opcional)
  const externalLink = document.querySelector('.external-link');
  if(externalLink) {
    externalLink.addEventListener('click', () => {
      console.log('Usuário acessou documento completo no Scribd');
      // Aqui você pode adicionar tracking/analytics
    });
  }
});

