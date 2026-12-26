# Údolí stability / Valley of Stability

Interaktivní doplněk výuky radioaktivity pro střední školy. Česká verze je `index.html`, anglická `en.html`.
Licence: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.cs). Kontakt: matej.forman@gmail.com

## Kde co upravit

| Co chcete změnit | Soubor |
|---|---|
| Texty v HTML (nadpisy, popisky pod obrázky, vzorce, legendy, karty úvodu, patička) | `index.html` (česky), `en.html` (anglicky) |
| Texty, které vypisují skripty (popisy aplikací, panely příběhu, nápisy v obrázcích, texty měnící se podle nastavení) | `js/texty-cs.js`, `js/texty-en.js` |
| Vzhled (barvy, písmo, rozvržení) | `css/style.css` |
| Data jader (generovaná, neupravovat ručně) | `js/data.js` |

Texty v `js/texty-*.js` mají tvar `klíč: 'text',`. Měňte jen text v apostrofech. Uvnitř textu nepoužívejte rovný apostrof `'` (místo něj `’`). Oba jazykové soubory mají stejné klíče ve stejném pořadí, takže se dají snadno porovnat vedle sebe. Klíč najdete tak, že v souboru `texty-cs.js` vyhledáte kus textu, který chcete změnit.

## Skripty

Načítají se v tomto pořadí (pořadí je důležité, sdílejí společné proměnné):

1. `lang.js` – přepínač CZ / EN
2. `data.js` – data 2 824 jader (ICRP 107, NUBASE, AME)
3. `texty-cs.js` nebo `texty-en.js` – texty a formát čísel
4. `mapa.js` – společné pomocné funkce, mapa 2D a údolí 3D
5. `prehled.js` – druhy rozpadu, poločas, škála poločasů
6. `vyuziti-pribeh.js` – aplikace, stupnice dávek, příběh Davida Hahna
7. `uvod.js` – úvod: proč se jádra rozpadají, původ izotopů, pohlcení záření
8. `stavebnice.js` – draslík-40 a stavebnice jader
9. `ovladani.js` – zvýraznění ovládání aktuálního slidu
10. `start.js` – hlavní smyčka a spuštění

Stránku lze otevřít přímo ze souboru, žádný server ani sestavení není potřeba.
