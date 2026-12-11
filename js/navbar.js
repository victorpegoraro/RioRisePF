// Carrega a navbar em todas as páginas (funciona sem servidor local)
(function() {
  // Detecta qual página está ativa
  const currentPage = document.body.getAttribute('data-page') || '';
  
  // HTML da navbar (inline para funcionar sem servidor)
  const navbarHTML = `
    <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="index.html">
          <span class="logo" aria-hidden="true"><i class="fa-solid fa-shield-halved"></i></span>
          <span class="brand-text">
            <h1>Polícia Federal</h1>
            <p class="brand-meta">Servidor 11</p>
          </span>
        </a>
        <button class="mobile-menu-toggle" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu-principal">
          <span class="hamburger"></span>
          <span class="hamburger"></span>
          <span class="hamburger"></span>
        </button>
        <nav class="main-nav" id="menu-principal" aria-label="Principal">
          <ul class="nav-list">
            <li><a href="index.html" data-page="index">Início</a></li>
            <li><a href="equipamento.html" data-page="equipamento">Equipamento</a></li>
            <li><a href="codigo-penal.html" data-page="codigo">Código Penal</a></li>
            <li><a href="comandos.html" data-page="comandos">Comandos</a></li>
            <li><a href="servico.html" data-page="servico">Serviço</a></li>
            <li><a href="biblia-rp.html" data-page="biblia">Bíblia RP</a></li>
          </ul>
        </nav>
      </div>
    </header>
  `;
  
  const temp = document.createElement('div');
  temp.innerHTML = navbarHTML;
  const fragment = document.createDocumentFragment();
  while (temp.firstChild) fragment.appendChild(temp.firstChild);
  document.body.insertBefore(fragment, document.body.firstChild);
  
  // Marca a página ativa na navegação
  if(currentPage) {
    const activeLink = document.querySelector(`.nav-list a[data-page="${currentPage}"]`);
    if(activeLink) {
      activeLink.classList.add('active');
    }
  }
  
  // Adiciona funcionalidade de scroll suave para links internos
  const navLinks = document.querySelectorAll('.nav-list a');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      // Se for âncora na mesma página
      if(href.startsWith('#')) {
        const targetId = href.substring(1);
        const targetSection = document.getElementById(targetId);
        if(targetSection) {
          e.preventDefault();
          targetSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
  
  // Scrollspy: destaca o link ativo conforme scroll
  const sections = document.querySelectorAll('section[id]');
  if(sections.length > 0) {
    function updateActiveLink() {
      const scrollPos = window.scrollY + 120;
      sections.forEach(sec => {
        const top = sec.offsetTop;
        const bottom = top + sec.offsetHeight;
        const id = sec.getAttribute('id');
        const link = document.querySelector(`.nav-list a[href="#${id}"]`);
        if(!link) return;
        if(scrollPos >= top && scrollPos < bottom) {
          document.querySelectorAll('.nav-list a').forEach(a => a.classList.remove('active'));
          link.classList.add('active');
        }
      });
    }
    window.addEventListener('scroll', updateActiveLink);
  }

  // Menu mobile toggle
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  const body = document.body;

  if(mobileMenuToggle && mainNav) {
    mobileMenuToggle.addEventListener('click', () => {
      const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      
      mobileMenuToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileMenuToggle.setAttribute('aria-label', isExpanded ? 'Abrir menu' : 'Fechar menu');
      mobileMenuToggle.classList.toggle('active');
      mainNav.classList.toggle('active');
      body.classList.toggle('menu-open');
    });

    // Fecha o menu ao clicar em um link
    const navLinks = document.querySelectorAll('.nav-list a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        mainNav.classList.remove('active');
        body.classList.remove('menu-open');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        mobileMenuToggle.setAttribute('aria-label', 'Abrir menu');
      });
    });

    // Fecha o menu ao clicar fora dele
    document.addEventListener('click', (e) => {
      if(!e.target.closest('.site-header') && mainNav.classList.contains('active')) {
        mobileMenuToggle.classList.remove('active');
        mainNav.classList.remove('active');
        body.classList.remove('menu-open');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        mobileMenuToggle.setAttribute('aria-label', 'Abrir menu');
      }
    });

    // Fecha o menu ao pressionar ESC
    document.addEventListener('keydown', (e) => {
      if(e.key === 'Escape' && mainNav.classList.contains('active')) {
        mobileMenuToggle.classList.remove('active');
        mainNav.classList.remove('active');
        body.classList.remove('menu-open');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        mobileMenuToggle.setAttribute('aria-label', 'Abrir menu');
      }
    });
  }
})();

