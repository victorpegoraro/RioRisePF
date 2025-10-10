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

function renderList(items){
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
  const it = incidents.find(x=>x.id===+id);
  if(!it) return;
  modalTitle.textContent = it.title;
  modalBody.innerHTML = `<p><strong>Local:</strong> ${it.location}</p><p><strong>Relato:</strong> ${it.description}</p>`;
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden','false');
}

function closeModal(){
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden','true');
}

document.addEventListener('click', (e)=>{
  if(e.target.matches('[data-id]')){
    openModal(e.target.getAttribute('data-id'));
  }
  if(e.target === modalClose) closeModal();
});

search.addEventListener('input', (e)=>{
  const q = e.target.value.toLowerCase().trim();
  renderList(incidents.filter(i=>i.title.toLowerCase().includes(q) || i.location.toLowerCase().includes(q)));
});

// Inicializa
renderList(incidents);
