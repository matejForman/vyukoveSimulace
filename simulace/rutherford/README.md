# Co je uvnitř atomu? / What is inside the atom?

Interaktivní příběh o Rutherfordově pokusu (6 kroků a prémiová odbočka o prvním urychlovači) pro střední školy. Česká verze je `index.html`, anglická `en.html`.
Licence: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.cs). Kontakt: matej.forman@gmail.com

## Kde co upravit

| Co chcete změnit | Soubor |
|---|---|
| Příběh, úkoly, vysvětlení, popisky ovládání a nápisy v obrázcích | `js/texty-cs.js`, `js/texty-en.js` |
| Nadpis, podnadpis, poznámka o modelu a zdrojích, patička | `index.html` (česky), `en.html` (anglicky) |
| Vzhled | `css/style.css` |

Oba jazykové soubory mají stejnou strukturu. Texty jsou v uvozovkách nebo zpětných apostrofech; části `${…}` doplňuje program, neměňte je.

## Skripty

Načítají se v tomto pořadí: `lang.js` (přepínač CZ / EN), `texty-cs.js` nebo `texty-en.js`, `fyzika.js` (dráhy a počty záblesků), `stav.js` (uložený postup), `kresleni.js` (kreslicí pomůcky), `kroky.js` (logika a obrázky kroků), `ovladani.js` (ovládání a hlavní smyčka).

Stránku lze otevřít přímo ze souboru, žádný server ani sestavení není potřeba.
