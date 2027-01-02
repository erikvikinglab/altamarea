// Al primo accesso porta alla lingua del browser. Dopo non fa più niente: vale ciò che sceglie la persona.
// Va nell'head di ogni pagina, prima dei fogli di stile. Solo le pagine nella lingua principale hanno data-lingue:
//   <script src="/js/lingua.js" data-lingue="it=/it/"></script>
// Nelle altre pagine si scrive senza data-lingue: segna l'accesso e non sposta nessuno.
(() => {
  const CHIAVE = 'primo-accesso', dove = document.currentScript.dataset.lingue;
  try {
    if (localStorage.getItem(CHIAVE)) return;
    localStorage.setItem(CHIAVE, 'fatto');
    if (!localStorage.getItem(CHIAVE)) return;
  } catch { return; } // Senza memoria non si sa se è il primo accesso: meglio non spostare nessuno.
  if (!dove) return;
  const altre = Object.fromEntries(dove.split(',').map(x => x.split('='))), qui = document.documentElement.lang;
  const lingua = (navigator.languages || [navigator.language]).map(l => l.slice(0, 2).toLowerCase()).find(l => l === qui || altre[l]);
  if (lingua && lingua !== qui) location.replace(new URL(altre[lingua], location.href).pathname + location.search + location.hash);
})();
