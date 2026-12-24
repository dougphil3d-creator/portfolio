/* =====================================================================
   Imagens de conceito do cliente, guardadas no navegador (IndexedDB),
   compartilhadas entre a aba 08 Conceito e o orçamento da aba 07 Pastas.
   Cada imagem pertence a um projeto (nome da pasta do projeto).
   ===================================================================== */
(function(){
  const BANCO = 'doug-conceito', LOJA = 'imagens';
  let db = null;
  function abrir(){
    if(db) return Promise.resolve(db);
    return new Promise((ok, erro) => {
      const r = indexedDB.open(BANCO, 1);
      r.onupgradeneeded = () => { const s = r.result.createObjectStore(LOJA, { keyPath:'id' }); s.createIndex('projeto', 'projeto'); };
      r.onsuccess = () => { db = r.result; ok(db); };
      r.onerror = () => erro(r.error);
    });
  }
  const tx = (modo, fn) => abrir().then(d => new Promise((ok, erro) => {
    const t = d.transaction(LOJA, modo), s = t.objectStore(LOJA), res = fn(s);
    t.oncomplete = () => ok(res && 'result' in res ? res.result : res); t.onerror = () => erro(t.error);
  }));
  const chave = p => String(p || '').trim().toLowerCase();

  // reduz a imagem (lado maior até 1600 px) e devolve um JPEG em dataURL, leve para o PDF e para o navegador
  function preparar(arquivo, max = 1600){
    return new Promise((ok, erro) => {
      const url = URL.createObjectURL(arquivo), img = new Image();
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height)), w = Math.round(img.width * k), h = Math.round(img.height * k);
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url); ok({ dataURL: c.toDataURL('image/jpeg', .86), w, h });
      };
      img.onerror = () => { URL.revokeObjectURL(url); erro(new Error('imagem inválida')); };
      img.src = url;
    });
  }

  window.CONCEITO = {
    chave,
    listar: projeto => tx('readonly', s => s.index('projeto').getAll(chave(projeto))).then(l => (l || []).sort((a, b) => a.criado - b.criado)),
    salvar: item => tx('readwrite', s => s.put({ ...item, projeto: chave(item.projeto) })),
    remover: id => tx('readwrite', s => s.delete(id)),
    preparar,
  };
})();
