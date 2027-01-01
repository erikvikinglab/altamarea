// Approdo: i dati inventati dell'app di esempio. Tra una situazione e l'altra cambia solo quanto conta ogni voce.
const Approdo = (() => {
  const voci = [
    { id: 'arrivi', nome: 'Arrivi', livello: 'quieto', goccia: '3 oggi', riga: 'Libeccio alle 11:30', titolo: 'Libeccio arriva alle 11:30', elenco: [['Libeccio, 12 m', '11:30'], ['Stella, 9 m', '15:00'], ['Nina, 14 m', '17:00']], colonna: 1 },
    { id: 'vento', nome: 'Vento', livello: 'fermo', goccia: '9 nodi', riga: 'Brezza fino a sera', titolo: 'Brezza leggera fino a sera', serie: [['9', 8], ['11', 11], ['13', 14], ['15', 13], ['17', 10], ['19', 9]], unita: 'nodi', colonna: 1 },
    { id: 'posti', nome: 'Posti barca', livello: 'fermo', goccia: '6 liberi', riga: '42 posti occupati su 48', titolo: '6 posti liberi stanotte', testo: 'Il più grande è il B9, fino a 15 metri.', colonna: 1 },
    { id: 'incassi', nome: 'Incassi', livello: 'quieto', goccia: '420 € oggi', riga: '420 € oggi', titolo: '420 € oggi, 2.610 € in settimana', serie: [['Lun', 310], ['Mar', 245], ['Mer', 520], ['Gio', 380], ['Ven', 735], ['Sab', 420]], unita: '€', colonna: 2 },
    { id: 'messaggi', nome: 'Messaggi', livello: 'fermo', goccia: '1 da leggere', riga: 'Luca chiede un posto più largo', titolo: 'Luca chiede un posto più largo', testo: 'Stella è larga 3,2 metri. L’A4 è libero e ci sta.', azioni: [{ id: 'sposta', testo: 'Dagli l’A4' }, { id: 'no', testo: 'Non posso' }], colonna: 2 },
    { id: 'lavori', nome: 'Lavori', livello: 'fermo', goccia: 'Luce al molo C', riga: 'Lampione spento al molo C', titolo: 'Lampione spento al molo C', testo: 'L’elettricista passa domani mattina.', colonna: 2 }
  ];
  const con = m => voci.map(v => ({ ...v, ...m[v.id] }));
  const forte = { livello: 'urgente', goccia: '36 nodi', riga: 'Raffiche dalle 19', titolo: 'Vento a 36 nodi dalle 19', serie: [['15', 13], ['16', 17], ['17', 22], ['18', 29], ['19', 36]], azioni: [{ id: 'avvisa', testo: 'Avvisa gli equipaggi' }] };
  const tardi = { goccia: 'Nina alle 17:30', riga: 'Nina alle 17:30', titolo: 'Nina arriva alle 17:30', elenco: [['Nina, 14 m', '17:30']] };
  return {
    voci, forte,
    calma: con({}),
    arrivo: con({ arrivi: { livello: 'attivo', titolo: 'Libeccio arriva tra 10 minuti' } }),
    vento: con({ vento: forte }),
    // Le 17, per il confronto con l'app di sempre.
    sera: con({ arrivi: tardi }), seraVento: con({ arrivi: tardi, vento: forte }),
    detto: { avvisa: 'Nell’app vera partirebbe un messaggio ai 42 equipaggi.', sposta: 'Nell’app vera Luca riceverebbe il nuovo posto.', no: 'Nell’app vera Luca riceverebbe una risposta.' }
  };
})();
if (typeof module !== 'undefined') module.exports = Approdo;
