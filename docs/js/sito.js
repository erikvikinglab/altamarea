{
  const $ = id => document.getElementById(id), A = window.Altamarea;
  // I testi stanno in coppia, inglese e italiano: se ne cambi uno, cambia anche l'altro.
  const IT = document.documentElement.lang === 'it', t = (en, it) => IT ? it : en, Approdo = creaApprodo(IT ? 'it' : 'en');
  // Un file trascinato per errore sulla pagina non si apre e non viene letto.
  for (const ev of ['dragover', 'drop']) addEventListener(ev, e => e.preventDefault());

  // Apertura: la stessa app su computer e telefono.
  const dillo = (v, a) => { $('esito').textContent = Approdo.detto[a] || ''; };
  const sulTelefono = l => l.filter(v => v.id !== 'lavori');
  const largo = A.Schermo($('largo'), { voci: Approdo.arrivo, colonne: 2, suAzione: dillo });
  const stretto = A.Schermo($('stretto'), { voci: sulTelefono(Approdo.arrivo), suAzione: dillo });
  const NOTE = { calma: '', arrivo: t('1 arriving', '1 arriva'), vento: t('3 at sea', '3 in mare') };
  const PAROLE = { calma: t('Nothing new: the items stay small and the screen can breathe.', 'Niente di nuovo: le voci restano piccole e lo schermo respira.'), arrivo: t('Needed now: Arrivals grows and turns purple, the others stay where they are.', 'Serve adesso: Arrivi cresce e diventa viola, le altre restano al loro posto.'), vento: t('It can’t wait: the wind takes half the screen, and no dialog covers the rest.', 'Non può aspettare: il vento prende metà schermo, e nessuna finestra copre il resto.') };
  const barche = $('nav-eroe').children;
  document.querySelectorAll('input[name=sit]').forEach(r => r.addEventListener('change', () => {
    for (const s of [largo, stretto]) s.libera();
    largo.aggiorna(Approdo[r.value], { subito: true }); stretto.aggiorna(sulTelefono(Approdo[r.value]), { subito: true });
    const b = [...barche].find(x => x.textContent.startsWith(t('Boats', 'Barche')));
    if (NOTE[r.value]) b.dataset.nota = NOTE[r.value]; else delete b.dataset.nota;
    $('esito').textContent = PAROLE[r.value];
  }));

  // Confronto: la stessa notizia nelle due app.
  const c = A.Schermo($('confronto'), { voci: sulTelefono(Approdo.sera), suAzione: (v, a) => { $('d-alta').textContent = Approdo.detto[a]; } });
  const solita = (forte, chiusa) => {
    $('s-velo').hidden = !forte || chiusa; $('s-toast').hidden = forte;
    $('s-n').textContent = forte ? 5 : 4; $('s-vento-n').textContent = forte ? t('36 knots', '36 nodi') : t('9 knots', '9 nodi');
  };
  $('alza').addEventListener('click', e => {
    const si = e.currentTarget.getAttribute('aria-pressed') !== 'true';
    e.currentTarget.setAttribute('aria-pressed', si); e.currentTarget.textContent = si ? t('Calm the wind', 'Cala il vento') : t('Raise the wind', 'Alza il vento');
    c.libera(); c.aggiorna(sulTelefono(si ? Approdo.seraVento : Approdo.sera), { subito: true }); solita(si);
    $('d-sempre').textContent = si ? t('A dialog covers everything and doesn’t say how much, or when. Press OK.', 'Una finestra copre tutto e non dice quanto, né quando. Premi OK.') : t('Dots, identical boxes, a notice at the bottom.', 'Pallini, riquadri tutti uguali, un avviso in basso.');
    $('d-alta').textContent = si ? t('The wind grows in its own place: how much, from when, what to do.', 'Il vento cresce al suo posto: quanto, da che ora, che cosa fare.') : t('Each item says how it’s doing in words. Nothing asks for attention.', 'Ogni voce dice il suo stato a parole. Niente chiede attenzione.');
  });
  $('s-ok').addEventListener('click', () => { solita(true, true); $('d-sempre').textContent = t('Once the dialog is closed, all that’s left of the alert is a 5 on the bell and a box like the others.', 'Chiusa la finestra, dell’allerta restano un 5 sulla campana e un riquadro come gli altri.'); $('alza').focus(); });

  // Le tre schermate.
  const metri = { 3: 12, 4: 13, 7: 15, 9: 15, 12: 12 };
  document.querySelectorAll('input[name=posto]').forEach(r => r.addEventListener('change', () => { $('posto').textContent = t(`B${r.value}, up to ${metri[r.value]} metres`, `B${r.value}, fino a ${metri[r.value]} metri`); aggiornaLibera(r.value); }));
  const libera = $('libera');
  const aggiornaLibera = n => {
    // Se la domanda è aperta, torna prima al pulsante: il posto è cambiato.
    document.querySelector('#c-molo .sicura')?.click(); document.querySelector(`input[name=posto][value="${n}"]`).focus({ preventScroll: true });
    libera.disabled = false; libera.dataset.conferma = t(`Libeccio loses berth B${n} and needs a phone call.`, `Libeccio perde il posto B${n} e va richiamata.`);
  };
  libera.addEventListener('marea-confermato', () => { const r = document.querySelector('input[name=posto]:checked'); if (r) r.checked = false; $('posto').textContent = t('No berth chosen', 'Nessun posto scelto'); libera.disabled = true; });
  $('arrivo').addEventListener('submit', e => { e.preventDefault(); $('arrivo-e').textContent = A.validaModulo(e.target) ? t('All correct, on to the berth.', 'Tutto corretto, si passa al posto.') : ''; });
  $('nav-app').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const s = b.childNodes[1].textContent.trim(); $('t-sez').textContent = s;
    document.querySelectorAll('#sezioni>[data-s]').forEach(x => { x.hidden = x.dataset.s !== s; });
  });
  $('rimanda').addEventListener('click', () => {
    const d = document.querySelector('#sezioni>:last-child'); delete $('nav-app').lastElementChild.dataset.nota; delete $('nav-app').lastElementChild.dataset.urgente;
    d.innerHTML = `<div class="m-avviso" role="status">${A.icona('check')}<p>${t('<strong>New link ready for Nina</strong>In the real app it would be sent now.', '<strong>Nuovo link pronto per Nina</strong>Nell’app vera partirebbe adesso.')}</p></div>`;
  });

  // Catalogo.
  const V = Object.fromEntries(Approdo.voci.map(v => [v.id, v])), esempi = (id, voci) => { $(id).innerHTML = voci.map(([v, f]) => `<div>${A.voce(v, f)}</div>`).join(''); };
  A.Schermo($('c-schermo'), { voci: sulTelefono(Approdo.arrivo) });
  const forte = { ...V.vento, ...Approdo.forte };
  esempi('c-voce', [[V.posti, 'goccia'], [V.posti, 'riga'], [{ ...V.messaggi, livello: 'attivo' }, 'scheda'], [forte, 'piano']]);
  esempi('c-andamento', [[V.incassi, 'riga'], [{ ...V.incassi, livello: 'attivo' }, 'piano']]);
  esempi('c-elenco', [[V.arrivi, 'goccia'], [V.arrivi, 'riga'], [{ ...V.arrivi, livello: 'attivo' }, 'scheda']]);
  const l = sulTelefono(Approdo.arrivo); $('c-bilancio').innerHTML = A.bilancio(l, A.alloca(l));
  // Negli esempi fermi le voci non si aprono: i pulsanti servono solo dentro Schermo.
  document.querySelectorAll('#c-voce .m-voce,#c-andamento .m-voce,#c-elenco .m-voce').forEach(v => { v.parentElement.inert = true; });

  const livelli = IT ? ['Porto', 'Molo B', 'Posto 7', 'Servizi', 'Corrente'] : ['Marina', 'Pier B', 'Berth 7', 'Services', 'Power'], scendi = $('perc-giu');
  const limite = () => { scendi.disabled = $('perc').percorso.livelli.length >= livelli.length; };
  scendi.addEventListener('click', () => { const p = $('perc').percorso; if (p.livelli.length < livelli.length) p.scendi(livelli[p.livelli.length]); limite(); });
  $('perc').addEventListener('marea-percorso', limite);
  $('mod').addEventListener('submit', e => { e.preventDefault(); $('mod-e').textContent = A.validaModulo(e.target) ? t('All correct. In the real app the owner would be saved.', 'Tutto corretto. Nell’app vera l’armatore sarebbe salvato.') : ''; });

  // Allegato simulato: non c'è nessun campo per i file, quindi niente può essere scelto o inviato.
  const finto = $('finto'), nome = finto.querySelector('[data-nome]'), barra = $('finto-p'); let giro = 0;
  finto.addEventListener('click', () => {
    clearInterval(giro); let n = 0; barra.hidden = false; nome.textContent = t('libeccio.jpg, 2.4 MB', 'libeccio.jpg, 2,4 MB');
    const passo = () => { $('finto-b').value = n; barra.querySelector('div>span').textContent = n < 5 ? t(`${n} of 5`, `${n} di 5`) : t('Done, just pretending', 'Finito, per finta'); if (n++ >= 5) clearInterval(giro); };
    passo(); giro = setInterval(passo, 450);
  });

  // Icone: ricerca tra le 380.
  const lib = $('lib'); lib.innerHTML = '<div></div><p role="status" class="muto"></p><div class="lib"></div>';
  const cerca = A.Campo(lib.firstChild, { tipo: 'ricerca', etichetta: t('Find an icon', 'Cerca un’icona'), segnaposto: t('ship, wind, trash', 'nave, vento, trash'), facoltativo: true }).input;
  lib.querySelector('.m-sopra span')?.remove();
  const prime = ['ship', 'wind', 'waves', 'map-pin', 'calendar', 'phone', 'search', 'trash', 'lock', 'cash', 'sun', 'storm'];
  const mostra = () => {
    const q = cerca.value.trim(), n = q ? A.cercaIcone(q) : prime;
    lib.children[1].textContent = !q ? '' : n.length > 12 ? t(`The first 12 of ${n.length}`, `Le prime 12 di ${n.length}`) : n.length ? '' : t('No icons. Try a simpler word.', 'Nessuna icona. Prova una parola più semplice.');
    lib.lastChild.innerHTML = n.slice(0, 12).map(x => `<span>${A.icona(x)}${x}</span>`).join('');
  };
  lib.addEventListener('marea-campo', mostra); mostra();

  // Trova un componente e lo apre nella sua scheda.
  const art = [...document.querySelectorAll('.lista>article')], titolo = a => a.querySelector('h3').textContent;
  A.Ricerca($('cerca-c'), { etichetta: t('Find a component', 'Trova un componente'), segnaposto: t('For example confirmation', 'Per esempio conferma'), opzioni: art.map(titolo), suScelta: n => {
    const a = art.find(x => titolo(x) === n), p = a.closest('[role=tabpanel]');
    document.querySelector(`[aria-controls="${p.id}"]`).click();
    document.querySelector('.trovato')?.classList.remove('trovato'); a.classList.add('trovato'); a.scrollIntoView({ block: 'start' });
  } });

  // Copia il codice.
  const copia = (testo, fine) => { const no = () => fine(t('The browser doesn’t allow copying: select the code by hand.', 'Il browser non permette la copia: seleziona il codice a mano.')); try { navigator.clipboard.writeText(testo).then(() => fine(t('Copied', 'Copiato')), no); } catch { no(); } };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-copia]'); if (!b) return;
    if (b.dataset.copia === 'inizio') return copia($('inizio-t').textContent, x => { $('copiato').textContent = x; });
    copia(b.closest('.cod').querySelector('code').textContent, x => { b.nextElementSibling.textContent = x; });
  });
  document.querySelectorAll('.catalogo button.m-etichetta').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')));
  A.avvia();
}
