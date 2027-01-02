# Guida di Altamarea

Altamarea è un design system per applicazioni in cui l’attenzione è un bilancio. Ogni colonna dello schermo ha **12 unità**. Se una cosa sale, le altre scendono.

## Le cinque regole

1. **Il bilancio è 12.** Non aumentarlo mai per far entrare altro. Quello che non viene speso resta vuoto e si chiama respiro.
2. **Dichiara il livello, non la dimensione.** Scrivi quanto conta una voce adesso; `alloca` decide la forma.
3. **L’ordine non cambia mai.** Una voce cresce o si riduce dove si trova. Non riordinare per urgenza.
4. **La persona vince.** La voce che ha aperto resta aperta, anche se arriva un’urgenza. L’urgenza prende il posto migliore tra quelli rimasti.
5. **Si cambia nella quiete.** Un cambio non urgente aspetta `quiete`, 8 secondi dall’ultimo tocco.

## Livelli e forme

| Livello | Quando | Forma massima | Unità |
| --- | --- | --- | --- |
| fermo | Non c’è niente di nuovo | goccia | 1 |
| quieto | C’è qualcosa, può aspettare | riga | 2 |
| attivo | Serve in questo momento | scheda | 4 |
| urgente | Senza un intervento si perde qualcosa | piano | 6 |

Usa al massimo una voce urgente e sette voci per colonna: un piano e sei gocce fanno 12.

## Cosa sostituisce

| Di solito | In Altamarea |
| --- | --- |
| Notifica a comparsa | La voce interessata sale di livello |
| Finestra modale | La voce si apre in piano |
| Pallino rosso con un numero | La forma goccia dice cosa c’è, a parole. Nella navigazione la linea si alza e porta la nota |
| Pannello pieno di riquadri uguali | Voci di forma diversa secondo il livello |

## Colore

Lo sfondo è bianco. I pulsanti, le voci, i campi e le scelte hanno solo un contorno fine nero, `line` a 1px, senza riempimento.

Il viola, `attivo`, dice una cosa sola: questo è attivo adesso. Usalo per il pulsante mentre viene premuto, l’opzione scelta, la voce aperta e la voce di livello attivo. L’unica eccezione è la scelta sicura in Conferma, piena in viola. Non usarlo per decorare o per indicare una categoria.

Il rosso cremisi, `errore`, segna i campi da correggere e la scelta che non si annulla in Conferma: contorno, icona e testo. Diventa un fondo solo mentre si preme quella scelta. È un rosso freddo, che tende al viola.

Il nero pieno, `urgente`, è riservato alle voci urgenti e porta sempre anche la parola Urgente. Sui fondi pieni usa `on-attivo` e `on-urgente` per testo e contorni. Per testo, icone e linee viola sul fondo usa `attivo-testo`: di notte è più chiaro di `attivo`.

### Chiaro e scuro

I due temi sono `giorno` e `notte`. Ogni app li gestisce entrambi e, se non dici altro, segue il dispositivo, anche quando cambia mentre l’app è aperta.

- `data-tema="giorno"` o `data-tema="notte"` forza un tema, su tutta la pagina o su una sua parte. Se l’app fa scegliere, offri tre voci: Come il dispositivo, Chiaro, Scuro.
- Metti nella pagina `<meta name="color-scheme" content="light dark">`: evita il lampo bianco all’apertura e impedisce al telefono di invertire i colori da solo.
- Dai sempre allo sfondo `ground` e al testo `ink`. Un colore scritto a mano, anche bianco o nero, nell’altro tema si rompe.
- Grafici e disegni prendono il colore dal testo che li circonda, `currentColor`.

## Caratteri

Un solo carattere, Albert Sans, nei pesi leggeri. Più una forma è grande, più il tratto si assottiglia: 400 in `testo-goccia` e `testo-riga`, 300 in `testo-scheda`, 250 in `testo-piano`, 200 in `titolo`. Il testo corrente è a 350.

Non scendere sotto 350 per i testi fino a 16px e non superare 500: il peso maggiore è riservato alla parola Urgente. Usa `titolo` una volta per schermata. Non scendere sotto 15px, tranne che per i numeri dei grafici, a 14px.

Albert Sans ha licenza SIL Open Font License 1.1: si usa gratis anche in prodotti commerciali e si può includere nelle app. Il file è `altamarea/AlbertSans.woff2`; distribuisci insieme la licenza `altamarea/LICENZE.txt` e non vendere il font da solo.

## Spazio e movimento

`unita` misura 44px, quindi anche la forma più piccola si tocca bene, e cresce con la dimensione del testo scelta dalla persona. Tra le voci c’è `gap-marea`. Una voce cambia forma in `durata-marea` con `curva-marea`; con il movimento ridotto cambia subito. A parte l’Interruttore, non animare altro.

## Parole

Dai del tu. Scrivi il fatto, poi cosa si può fare: “Il pagamento di 96 € non è passato”, poi “Manda un nuovo link”. Niente punti esclamativi. Ogni voce ha quattro testi, uno per forma: goccia fino a 18 caratteri, riga fino a 40, titolo fino a 48, testo fino a 120.

## Icone

380 icone Lucide divise in 21 argomenti, con nomi in inglese uguali in ogni lingua. Il tratto è 1,25, sottile come il carattere, e il colore è sempre `ink` o quello del testo vicino. Accompagnano una parola; stanno da sole solo per gesti noti come Indietro, Cerca e Chiudi, con un nome per i lettori di schermo. Licenze ISC e MIT, libere anche per uso commerciale: vedi Licenze.

## Quale componente

| Devi | Usa |
| --- | --- |
| Mostrare un argomento dell’app | Voce, Andamento o Elenco dentro Schermo |
| Far scegliere tra 2 o 3 opzioni | Scelta, oppure Opzione se servono spiegazioni |
| Far scegliere tra molte | Selettore, oltre venti Ricerca |
| Accendere qualcosa con effetto subito | Interruttore |
| Segnare più cose | Spunta |
| Chiedere un dato con un formato (telefono, email, IBAN) | Campo con il suo tipo |
| Chiedere un numero con unità | Campo di tipo misura, peso, importo o numero |
| Chiedere un numero | Quantita se piccolo, Cursore se approssimato, Campo se esatto |
| Fare qualcosa che non si annulla | Conferma |
| Dire com’è andata | Avviso vicino all’azione, con Annulla |
| Segnalare qualcosa altrove nell’app | Fai salire di livello la voce |

### Campi

Un campo è un solo contorno che contiene, in quest’ordine: icona, prefisso, testo, unità di misura, esito. Si usa solo ciò che serve.

- L’icona c’è quando il dato ha un formato riconoscibile. Il testo libero resta senza icona.
- L’etichetta è sempre sopra. Il segnaposto è un esempio, mai l’unica spiegazione.
- L’unità di misura sta dentro il campo a destra, così la persona scrive solo il numero.
- Il controllo arriva all’uscita dal campo. L’errore ha contorno più spesso, icona e una frase che dice cosa correggere, tutti in `errore`. Il campo corretto ha una spunta in `attivo-testo`.
- Il campo disattivato è tratteggiato, e se può spiega perché.

Niente si apre sopra la pagina: Menu, Ricerca, Conferma e Aiuto spingono il resto invece di coprirlo.

## Accessibilità

Ogni voce è un pulsante che dichiara se è aperta. Un’urgenza nuova viene annunciata alle tecnologie assistive senza spostare il focus. L’anello `focus` è di 3px.

## Uso nel codice

Carica `altamarea/bundle.css` e `altamarea/bundle.js` insieme ad `altamarea/tokens.css`, poi chiama `Altamarea.Schermo(elemento, { voci })`. I componenti standard si attivano da soli al caricamento; per HTML aggiunto dopo chiama `Altamarea.avvia(elemento)`. Il vecchio nome `Marea` resta valido come sinonimo di `Altamarea`. Gli eventi (`marea-campo`) e i token (`gap-marea`, `durata-marea`) non cambiano nome. Nei test usa `Altamarea.verifica(voci)`, che restituisce la lista delle regole violate. `Altamarea.alloca` è una funzione pura e si può riscrivere in Swift o Kotlin.

### Lingue

I componenti scrivono da soli alcune frasi: Urgente, i messaggi dei campi, i mesi, le pagine. Seguono la lingua di `<html lang>`: vuota o `it` dà l’italiano, ogni altra l’inglese. Numeri e date seguono la stessa regola; in inglese la data resta giorno, mese, anno. Se cambi lingua senza ricaricare, ridisegna i componenti. Per i tuoi testi puoi usare `Altamarea.T('Salva', 'Save')`. Nomi di classi, attributi, eventi e funzioni non cambiano.

## Licenze

Tutto ciò che entra in Altamarea e non è nostro, che sia un carattere, un’icona, un’immagine o una libreria, deve essere:

- gratuito, anche per uso commerciale;
- ridistribuibile, anche dentro prodotti in vendita;
- senza altri obblighi, tranne la citazione nel file delle licenze. Mai una citazione obbligatoria dentro l’app.

Prima di aggiungere qualcosa leggi la licenza originale. Poi aggiungi una voce e il testo completo a `altamarea/LICENZE.txt`, che va distribuito insieme ad Altamarea. Licenze che di solito vanno bene: MIT, ISC, BSD, Apache 2.0, CC0. Non vanno bene quelle solo per uso personale o non commerciale, e quelle che impongono la stessa licenza al prodotto, come GPL.

| Materiale | Licenza | Oltre alla citazione |
| --- | --- | --- |
| Icone Lucide, in parte derivate da Feather | ISC e MIT | Niente |
| Carattere Albert Sans | SIL OFL 1.1 | Il file del carattere non si vende da solo e resta sotto OFL. Le app che lo usano sono libere |
