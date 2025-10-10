// handlers para equipamento
const btnPrintEq = document.getElementById('btn-print');
const btnExportEq = document.getElementById('btn-export');
const equipSection = document.querySelector('.equip-section');

function exportText(filename, text){
  const blob = new Blob([text], {type: 'text/plain'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

if(btnPrintEq && equipSection){
  btnPrintEq.addEventListener('click', ()=>{
    const win = window.open('','_blank');
    win.document.write('<html><head><title>Equipamentos</title>');
    win.document.write('<link rel="stylesheet" href="css/equipamento.css">');
    win.document.write('</head><body>');
    win.document.write(equipSection.innerHTML);
    win.document.write('</body></html>');
    win.document.close();
    setTimeout(()=>win.print(), 300);
  });
}

if(btnExportEq && equipSection){
  btnExportEq.addEventListener('click', ()=>{
    exportText('equipamentos_serv11.txt', equipSection.innerText);
  });
}
