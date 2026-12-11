document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.equip-card').forEach(card => {
    const list = card.querySelector('.equip-list');
    const header = card.querySelector('.card-header h3');
    if (!list || !header) return;
    const count = list.querySelectorAll('li').length;
    if (!count) return;
    const badge = document.createElement('span');
    badge.className = 'equip-count';
    badge.textContent = `${count} itens`;
    header.appendChild(badge);
  });
});
