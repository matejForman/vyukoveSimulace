# Logaritmické pravítko / The slide rule

Interaktivní stránka o tom, jak funguje logaritmické pravítko, od počítadla a logaritmů přes tabulky až po pravítko v ruce a logaritmy v dnešních počítačích (7 kapitol). Česká verze je `index.html`, anglická `en.html`.
Kontakt: matej.forman@gmail.com

## Kde co upravit

| Co chcete změnit | Soubor |
|---|---|
| Návod, popisky, vysvětlení a nápisy v obrázcích | `js/texty-cs.js`, `js/texty-en.js` |
| Úvodní texty kapitol, nadpisy, odkazy na obrázky pravítek, poznámka o zdrojích, patička | `index.html` (česky), `en.html` (anglicky) |
| Vzhled | `css/style.css` |

Oba jazykové soubory mají stejnou strukturu. Části `${…}` doplňuje program, neměňte je.

## Skripty

Načítají se v tomto pořadí: `lang.js` (přepínač CZ / EN), `texty-cs.js` nebo `texty-en.js`, `zaklad.js` (barvy, kreslení čar, formát čísel, animační smyčka), `pocitadlo.js` (kapitola Úvod: počítadlo a návod), `proc.js`, `stupnice.js`, `historie.js`, `tabulky.js`, `pravitko.js`, `dnes.js` (po jedné kapitole) a `start.js` (přepínání kapitol).

Stránku lze otevřít přímo ze souboru, žádný server ani sestavení není potřeba.
