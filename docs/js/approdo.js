// Approdo: i dati inventati dell'app di esempio, in inglese e in italiano uno accanto all'altro.
// Tra una situazione e l'altra cambia solo quanto conta ogni voce.
const creaApprodo = lingua => {
  const t = (en, it) => lingua === 'it' ? it : en;
  const voci = [
    { id: 'arrivi', nome: t('Arrivals', 'Arrivi'), livello: 'quieto', goccia: t('3 today', '3 oggi'), riga: t('Libeccio at 11:30', 'Libeccio alle 11:30'), titolo: t('Libeccio arrives at 11:30', 'Libeccio arriva alle 11:30'), elenco: [['Libeccio, 12 m', '11:30'], ['Stella, 9 m', '15:00'], ['Nina, 14 m', '17:00']], colonna: 1 },
    { id: 'vento', nome: t('Wind', 'Vento'), livello: 'fermo', goccia: t('9 knots', '9 nodi'), riga: t('Breeze until evening', 'Brezza fino a sera'), titolo: t('Light breeze until evening', 'Brezza leggera fino a sera'), serie: [['9', 8], ['11', 11], ['13', 14], ['15', 13], ['17', 10], ['19', 9]], unita: t('knots', 'nodi'), colonna: 1 },
    { id: 'posti', nome: t('Berths', 'Posti barca'), livello: 'fermo', goccia: t('6 free', '6 liberi'), riga: t('42 of 48 berths taken', '42 posti occupati su 48'), titolo: t('6 free berths tonight', '6 posti liberi stanotte'), testo: t('The largest is B9, up to 15 metres.', 'Il più grande è il B9, fino a 15 metri.'), colonna: 1 },
    { id: 'incassi', nome: t('Takings', 'Incassi'), livello: 'quieto', goccia: t('€420 today', '420 € oggi'), riga: t('€420 today', '420 € oggi'), titolo: t('€420 today, €2,610 this week', '420 € oggi, 2.610 € in settimana'), serie: [[t('Mon', 'Lun'), 310], [t('Tue', 'Mar'), 245], [t('Wed', 'Mer'), 520], [t('Thu', 'Gio'), 380], [t('Fri', 'Ven'), 735], [t('Sat', 'Sab'), 420]], unita: '€', colonna: 2 },
    { id: 'messaggi', nome: t('Messages', 'Messaggi'), livello: 'fermo', goccia: t('1 to read', '1 da leggere'), riga: t('Luca asks for a wider berth', 'Luca chiede un posto più largo'), titolo: t('Luca asks for a wider berth', 'Luca chiede un posto più largo'), testo: t('Stella is 3.2 metres wide. A4 is free and she fits.', 'Stella è larga 3,2 metri. L’A4 è libero e ci sta.'), azioni: [{ id: 'sposta', testo: t('Give him A4', 'Dagli l’A4') }, { id: 'no', testo: t('I can’t', 'Non posso') }], colonna: 2 },
    { id: 'lavori', nome: t('Repairs', 'Lavori'), livello: 'fermo', goccia: t('Light on pier C', 'Luce al molo C'), riga: t('Lamp out on pier C', 'Lampione spento al molo C'), titolo: t('Lamp out on pier C', 'Lampione spento al molo C'), testo: t('The electrician is coming tomorrow morning.', 'L’elettricista passa domani mattina.'), colonna: 2 }
  ];
  const con = m => voci.map(v => ({ ...v, ...m[v.id] }));
  const forte = { livello: 'urgente', goccia: t('36 knots', '36 nodi'), riga: t('Gusts from 19:00', 'Raffiche dalle 19'), titolo: t('36-knot wind from 19:00', 'Vento a 36 nodi dalle 19'), serie: [['15', 13], ['16', 17], ['17', 22], ['18', 29], ['19', 36]], azioni: [{ id: 'avvisa', testo: t('Warn the crews', 'Avvisa gli equipaggi') }] };
  const nina = t('Nina at 17:30', 'Nina alle 17:30'), tardi = { goccia: nina, riga: nina, titolo: t('Nina arrives at 17:30', 'Nina arriva alle 17:30'), elenco: [['Nina, 14 m', '17:30']] };
  return {
    voci, forte,
    calma: con({}),
    arrivo: con({ arrivi: { livello: 'attivo', titolo: t('Libeccio in 10 minutes', 'Libeccio arriva tra 10 minuti') } }),
    vento: con({ vento: forte }),
    // Le 17, per il confronto con l'app di sempre.
    sera: con({ arrivi: tardi }), seraVento: con({ arrivi: tardi, vento: forte }),
    detto: {
      avvisa: t('In the real app, a message would go out to the 42 crews.', 'Nell’app vera partirebbe un messaggio ai 42 equipaggi.'),
      sposta: t('In the real app, Luca would receive the new berth.', 'Nell’app vera Luca riceverebbe il nuovo posto.'),
      no: t('In the real app, Luca would receive a reply.', 'Nell’app vera Luca riceverebbe una risposta.')
    }
  };
};
if (typeof module !== 'undefined') module.exports = creaApprodo;
