# Altamarea guide

Altamarea is a design system for applications where attention is a budget. Every column on the screen has **12 units**. If one thing rises, the others go down.

Names in the code are Italian and never change: components, properties, levels, tokens and events. This guide explains them in English. The main ones: `voce` is an item, `livello` a level, `goccia` a drop, `riga` a row, `scheda` a card, `piano` a full panel, `respiro` breathing room, `giorno` day, `notte` night.

## The five rules

1. **The budget is 12.** Never raise it to fit more in. What is not spent stays empty, and is called breathing room.
2. **Declare the level, not the size.** Say how much an item matters now; `alloca` decides its shape.
3. **The order never changes.** An item grows or shrinks where it is. Do not reorder by urgency.
4. **The person wins.** The item they opened stays open, even when something urgent arrives. The urgent item takes the best place among those left.
5. **Change happens in the quiet.** A change that is not urgent waits for `quiete`, 8 seconds after the last touch.

## Levels and shapes

| Level | When | Largest shape | Units |
| --- | --- | --- | --- |
| fermo (still) | There is nothing new | goccia | 1 |
| quieto (quiet) | There is something, it can wait | riga | 2 |
| attivo (active) | It is needed right now | scheda | 4 |
| urgente (urgent) | Something is lost unless someone acts | piano | 6 |

Use at most one urgent item and seven items per column: one panel and six drops make 12.

## What it replaces

| Usually | In Altamarea |
| --- | --- |
| Pop-up notification | The item concerned rises one level |
| Modal window | The item opens as a panel |
| Red dot with a number | The drop shape says what is there, in words. In the navigation the line rises and carries the note |
| Dashboard full of equal boxes | Items of different shapes, according to their level |

## Colour

The background is white. Buttons, items, fields and choices have only a fine black outline, `line` at 1px, with no fill.

Violet, `attivo`, says one thing only: this is active now. Use it for a button while it is pressed, the chosen option, the open item and the item at the active level. The only exception is the safe choice in Conferma, filled in violet. Do not use it to decorate or to mark a category.

Crimson, `errore`, marks the fields to correct and the choice that cannot be undone in Conferma: outline, icon and text. It becomes a fill only while that choice is pressed. It is a cold red that leans towards violet.

Solid black, `urgente`, is reserved for urgent items and always comes with the word Urgent. On solid fills use `on-attivo` and `on-urgente` for text and outlines. For violet text, icons and lines on the background use `attivo-testo`: at night it is lighter than `attivo`.

### Light and dark

The two themes are `giorno` (day) and `notte` (night). Every app handles both and, unless you say otherwise, follows the device, even when it changes while the app is open.

- `data-tema="giorno"` or `data-tema="notte"` forces a theme, on the whole page or on a part of it. If the app lets people choose, offer three options: Same as device, Light, Dark.
- Put `<meta name="color-scheme" content="light dark">` in the page: it avoids the white flash on opening and stops the phone from inverting the colours by itself.
- Always give the background `ground` and the text `ink`. A colour written by hand, even white or black, breaks in the other theme.
- Charts and drawings take their colour from the text around them, `currentColor`.

## Type

One typeface, Albert Sans, in its light weights. The larger the shape, the thinner the stroke: 400 in `testo-goccia` and `testo-riga`, 300 in `testo-scheda`, 250 in `testo-piano`, 200 in `titolo`. Body text is 350.

Do not go below 350 for text up to 16px and do not go above 500: the heaviest weight is reserved for the word Urgent. Use `titolo` once per screen. Do not go below 15px, except for the numbers in charts, at 14px.

Albert Sans is under the SIL Open Font License 1.1: it is free in commercial products too, and can be included in apps. The file is `altamarea/AlbertSans.woff2`; distribute the licence `altamarea/LICENZE.txt` with it and do not sell the font on its own.

## Space and motion

`unita` is 44px, so even the smallest shape is easy to touch, and it grows with the text size the person has chosen. Between items there is `gap-marea`. An item changes shape in `durata-marea` with `curva-marea`; with reduced motion it changes at once. Apart from Interruttore, do not animate anything else.

## Words

Speak directly to the person. Write the fact, then what can be done: “The €96 payment did not go through”, then “Send a new link”. No exclamation marks. Every item has four texts, one per shape: goccia up to 18 characters, riga up to 40, titolo up to 48, testo up to 120.

## Icons

380 Lucide icons in 21 topics, with English names that are the same in every language. The stroke is 1.25, as thin as the typeface, and the colour is always `ink` or that of the text nearby. They go with a word; they stand alone only for familiar gestures such as Back, Search and Close, with a name for screen readers. ISC and MIT licences, free for commercial use too: see Licences.

## Which component

| You need to | Use |
| --- | --- |
| Show a topic of the app | Voce, Andamento or Elenco inside Schermo |
| Let people choose between 2 or 3 options | Scelta, or Opzione if they need explaining |
| Let people choose among many | Selettore, over twenty Ricerca |
| Turn on something that takes effect at once | Interruttore |
| Tick several things | Spunta |
| Ask for data with a format (phone, email, IBAN) | Campo with its type |
| Ask for a number with a unit | Campo of type misura, peso, importo or numero |
| Ask for a number | Quantita if small, Cursore if approximate, Campo if exact |
| Do something that cannot be undone | Conferma |
| Say how it went | Avviso next to the action, with Undo |
| Point out something elsewhere in the app | Raise the level of the item |

### Fields

A field is a single outline that contains, in this order: icon, prefix, text, unit, result. Use only what is needed.

- The icon is there when the data has a recognisable format. Free text has no icon.
- The label is always above. The placeholder is an example, never the only explanation.
- The unit sits inside the field on the right, so people write only the number.
- The check comes when leaving the field. An error has a thicker outline, an icon and a sentence that says what to correct, all in `errore`. A correct field has a tick in `attivo-testo`.
- A disabled field is dashed and, if it can, explains why.

Nothing opens on top of the page: Menu, Ricerca, Conferma and Aiuto push the rest instead of covering it.

## Accessibility

Every item is a button that declares whether it is open. A new urgent item is announced to assistive technologies without moving the focus. The `focus` ring is 3px.

## Using it in code

Load `altamarea/bundle.css` and `altamarea/bundle.js` together with `altamarea/tokens.css`, then call `Altamarea.Schermo(element, { voci })`. Standard components start by themselves on loading; for HTML added later call `Altamarea.avvia(element)`. The old name `Marea` still works as a synonym of `Altamarea`. Events (`marea-campo`) and tokens (`gap-marea`, `durata-marea`) keep their names. In tests use `Altamarea.verifica(voci)`, which returns the list of broken rules. `Altamarea.alloca` is a pure function and can be rewritten in Swift or Kotlin.

### Languages

Components write some sentences by themselves: Urgent, the messages of the fields, the months, the pages. They follow the language of `<html lang>`: empty or `it` gives Italian, any other gives English. Numbers and dates follow the same rule; in English the date stays day, month, year. If you change language without reloading, draw the components again. For your own texts you can use `Altamarea.T('Salva', 'Save')`, Italian first. Names of classes, attributes, events and functions do not change.

## Licences

Everything that goes into Altamarea and is not ours, whether a typeface, an icon, an image or a library, must be:

- free, for commercial use too;
- redistributable, also inside products that are sold;
- without other obligations, except the credit in the licence file. Never a mandatory credit inside the app.

Before adding something, read the original licence. Then add an entry and the full text to `altamarea/LICENZE.txt`, which must be distributed together with Altamarea. Licences that are usually fine: MIT, ISC, BSD, Apache 2.0, CC0. Not fine: those for personal or non-commercial use only, and those that impose the same licence on the product, such as GPL.

| Material | Licence | Besides the credit |
| --- | --- | --- |
| Lucide icons, partly derived from Feather | ISC and MIT | Nothing |
| Albert Sans typeface | SIL OFL 1.1 | The font file is not sold on its own and stays under the OFL. Apps that use it are free |
