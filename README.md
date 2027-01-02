# Altamarea

English · [Italiano](README.it.md)

A design system for apps that don’t interrupt.

Altamarea is a library of 44 components in HTML, CSS and JavaScript, with no dependencies. Every screen has 12 units of attention: you say how much each thing matters right now, Altamarea gives it the right shape and everything else shrinks. No dialogs over the page, no notices that disappear, no red dots.

Try it: https://altamarea.erikvikinglab.com

## Getting started

1. Download the repository with **Code**, then **Download ZIP**.
2. Copy the `altamarea` folder into your project.
3. Link the files:

```html
<link rel="stylesheet" href="altamarea/tokens.css">
<link rel="stylesheet" href="altamarea/bundle.css">

<div id="today"></div>

<script src="altamarea/bundle.js"></script>
<script>
  Altamarea.Schermo(document.getElementById('today'), {
    voci: [
      { id: 'arrivals', nome: 'Arrivals', livello: 'attivo',
        goccia: '3 today', riga: 'Libeccio at 11:30',
        titolo: 'Libeccio in 10 minutes' },
      { id: 'berths', nome: 'Berths', livello: 'fermo',
        goccia: '6 free', riga: '42 of 48 taken',
        titolo: '6 free berths tonight' }
    ]
  });
</script>
```

The same example is in [example.html](example.html). Names in the code are in Italian: the [guide](GUIDE.md) explains them.

## Language

The components speak English and Italian. What they write themselves, such as errors, months and “Urgent”, follows the `lang` attribute of the `html` element: with `lang="it"`, or without `lang`, it’s Italian; with any other value, English.

## Light and dark

Colours follow the device setting. In every page, add `<meta name="color-scheme" content="light dark">` and use `var(--ground)` for the background and `var(--ink)` for the text. To fix a theme, write `data-tema="giorno"` (light) or `data-tema="notte"` (dark) on the `html` element, or on just one part of the page.

## What’s inside

| Folder or file | Content |
| --- | --- |
| `altamarea/` | The library: styles, behaviour, colours and sizes, typeface, TypeScript types |
| `GUIDE.md` | The rules of use |
| `docs/` | The website, with all the components and their code |

## Licence

The code is under the [Apache 2.0](LICENSE) licence: use it for free, even in private or paid apps. The name Altamarea, the name Erik Viking Lab and their logos are not covered by the licence.

The Albert Sans typeface and the Lucide icons have their own licences, which also allow commercial use: the texts are in [altamarea/LICENZE.txt](altamarea/LICENZE.txt).
