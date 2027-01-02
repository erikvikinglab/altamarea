# Altamarea

[English](README.md) · Italiano

Un design system per applicazioni che non interrompono.

Altamarea è una libreria di 44 componenti in HTML, CSS e JavaScript, senza dipendenze. Ogni schermata ha 12 unità di attenzione: tu dici quanto conta ogni cosa in questo momento, Altamarea le dà la forma giusta e le altre si riducono. Niente finestre sopra la pagina, niente avvisi che spariscono, niente pallini rossi.

Da provare: https://altamarea.erikvikinglab.com

## Per iniziare

1. Scarica il repository con **Code**, poi **Download ZIP**.
2. Copia la cartella `altamarea` nel tuo progetto.
3. Collega i file:

```html
<link rel="stylesheet" href="altamarea/tokens.css">
<link rel="stylesheet" href="altamarea/bundle.css">

<div id="oggi"></div>

<script src="altamarea/bundle.js"></script>
<script>
  Altamarea.Schermo(document.getElementById('oggi'), {
    voci: [
      { id: 'arrivi', nome: 'Arrivi', livello: 'attivo',
        goccia: '3 oggi', riga: 'Libeccio alle 11:30',
        titolo: 'Libeccio arriva tra 10 minuti' },
      { id: 'posti', nome: 'Posti barca', livello: 'fermo',
        goccia: '6 liberi', riga: '42 occupati su 48',
        titolo: '6 posti liberi stanotte' }
    ]
  });
</script>
```

Lo stesso esempio è in [esempio.html](esempio.html).

## Lingua

I componenti parlano inglese e italiano. Le frasi che scrivono da soli, come gli errori, i mesi e “Urgente”, seguono l’attributo `lang` dell’elemento `html`: con `lang="it"`, o senza `lang`, sono in italiano; con qualsiasi altro valore, in inglese.

## Chiaro e scuro

I colori seguono l’impostazione del dispositivo. Metti in ogni pagina `<meta name="color-scheme" content="light dark">` e dai allo sfondo `var(--ground)` e al testo `var(--ink)`. Per fissare un tema scrivi `data-tema="giorno"` o `data-tema="notte"` nell’elemento `html`, oppure in una sola parte della pagina.

## Che cosa c’è

| Cartella o file | Contenuto |
| --- | --- |
| `altamarea/` | La libreria: stile, comportamento, colori e misure, carattere, tipi TypeScript |
| `GUIDA.md` | Le regole d’uso |
| `docs/` | Il sito, con tutti i componenti e il loro codice |

## Licenza

Il codice ha licenza [Apache 2.0](LICENSE): si usa gratis, anche in app private o in vendita. Il nome Altamarea, il nome Erik Viking Lab e i loro loghi non sono compresi nella licenza.

Il carattere Albert Sans e le icone Lucide hanno licenze proprie, libere anche per uso commerciale: i testi sono in [altamarea/LICENZE.txt](altamarea/LICENZE.txt).
