const incidents = [
  { id: 1, title: 'Assalto à mão armada', location: 'Centro', time: '5 min atrás', severity: 'Alta', description: 'Relato de assalto com arma de fogo em frente ao banco.' },
  { id: 2, title: 'Acidente de via', location: 'Avenida Principal', time: '12 min atrás', severity: 'Média', description: 'Acidente com dois veículos, sem vítimas graves.' },
  { id: 3, title: 'Distúrbio em bar', location: 'Bairros Altos', time: '20 min atrás', severity: 'Baixa', description: 'Briga entre frequentadores, possível lesão leve.' }
];

const listEl = document.getElementById('incidents-list');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const modalTitle = document.getElementById('modal-title');
const modalClose = document.getElementById('modal-close');
const search = document.getElementById('search');
const btnOcorrencias = document.getElementById('btn-ocorrencias');
const navLinks = document.querySelectorAll('.nav-list a');

// Scrollspy: destaca o link do menu conforme a seção visível
const sections = document.querySelectorAll('section[id]');

function onScrollSpy(){
  const scrollPos = window.scrollY + 120; // offset
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-list a[href="#${id}"]`);
    if(!link) return;
    if(scrollPos >= top && scrollPos < bottom){
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

window.addEventListener('scroll', onScrollSpy);

// Smooth behavior already provided by CSS `scroll-behavior: smooth`.
navLinks.forEach(a => {
  a.addEventListener('click', (e)=>{
    // close mobile menus here if added
  });
});

function renderList(items){
  if(!listEl) return;
  listEl.innerHTML = '';
  if(items.length === 0){
    listEl.innerHTML = '<li class="incident">Nenhuma ocorrência encontrada.</li>';
    return;
  }
  items.forEach(it => {
    const li = document.createElement('li');
    li.className = 'incident';
    li.innerHTML = `
      <div class="meta">
        <div class="badge">${it.severity}</div>
        <div>
          <strong>${it.title}</strong><br>
          <small class="muted">${it.location} · ${it.time}</small>
        </div>
      </div>
      <div>
        <button class="btn" data-id="${it.id}">Ver</button>
      </div>
    `;
    listEl.appendChild(li);
  });
}

function openModal(id){
  if(!modal || !modalBody || !modalTitle) return;
  const it = incidents.find(x=>x.id===+id);
  if(!it) return;
  modalTitle.textContent = it.title;
  modalBody.innerHTML = `<p><strong>Local:</strong> ${it.location}</p><p><strong>Relato:</strong> ${it.description}</p>`;
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden','false');
}

function closeModal(){
  if(!modal) return;
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden','true');
}

document.addEventListener('click', (e)=>{
  if(e.target && e.target.matches && e.target.matches('[data-id]')){
    openModal(e.target.getAttribute('data-id'));
  }
  if(e.target === modalClose) closeModal();
});

if(search){
  search.addEventListener('input', (e)=>{
    const q = e.target.value.toLowerCase().trim();
    renderList(incidents.filter(i=>i.title.toLowerCase().includes(q) || i.location.toLowerCase().includes(q)));
  });
}

if(btnOcorrencias){
  btnOcorrencias.addEventListener('click', ()=>{
    // se a lista existir, renderiza e foca; caso contrário, mostra modal com comunicado
    if(listEl){
      renderList(incidents);
      listEl.scrollIntoView({behavior:'smooth'});
    } else if(modal){
      modalTitle.textContent = 'Comunicados';
      modalBody.innerHTML = '<p>Não há uma seção de ocorrências nesta página. Em breve teremos mais detalhes.</p>';
      modal.classList.remove('hidden');
      modal.setAttribute('aria-hidden','false');
    }
  });
}

// Inicializa somente se a lista estiver presente
if(listEl) renderList(incidents);

// NOTE: handlers de equipamento foram movidos para js/equipamento.js
