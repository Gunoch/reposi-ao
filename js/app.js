// UI simples para listar exemplos, mostrar código e executar
(function(){
  const list = document.getElementById('example-list');
  const codeViewer = document.getElementById('code-viewer');
  const out = document.getElementById('output');
  const runBtn = document.getElementById('run-btn');
  const clearBtn = document.getElementById('clear-btn');
  const title = document.getElementById('example-title');
  const topic = document.getElementById('example-topic');

  const examples = window.JS_LESSON_EXAMPLES || [];
  let current = null;

  function setCurrentById(id){
    current = examples.find(e => e.id === id) || null;
    if (!current) return;
    title.textContent = current.titulo;
    topic.textContent = current.topico;
    codeViewer.textContent = current.codigo;
    out.innerHTML = '';
  }

  function populateList(){
    list.innerHTML = '';
    for (const ex of examples){
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.textContent = `(${ex.topico}) — ${ex.titulo}`;
      btn.onclick = () => setCurrentById(ex.id);
      li.appendChild(btn);
      list.appendChild(li);
    }
  }

  runBtn.addEventListener('click', () => {
    if (!current) return;
    try {
      current.run(out);
    } catch (err) {
      const msg = (err && err.message) ? err.message : String(err);
      const pre = document.createElement('pre');
      pre.className = 'out-line';
      pre.style.color = '#fda4af';
      pre.textContent = 'Erro: ' + msg;
      out.appendChild(pre);
      console.error(err);
    }
  });

  clearBtn.addEventListener('click', () => {
    out.innerHTML = '';
  });

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      runBtn.click();
    }
  });

  // Inicialização
  populateList();
  if (examples[0]) setCurrentById(examples[0].id);
})();
