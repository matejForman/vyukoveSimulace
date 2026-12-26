/* Stojatá vlna a čáry vodíku – české texty. Měňte jen texty, klíče a pořadí se shodují s texty-en.js. */
const TX={
LOCALE:'cs-CZ',
back:'← Výukové simulace',
h1:'Stojatá vlna a čáry vodíku',
lead:'Rutherford našel jádro, ale zůstaly dvě záhady: proč elektrony nespadnou a proč vodík svítí jen několika barvami? Obě mají stejné řešení.',
introTitle:'Než začnete',
intro:[
{h:'Čárový kód prvků',
 p:'<p>Rozžhavené vlákno žárovky svítí všemi barvami. Když světlo rozložíte hranolem, uvidíte souvislou duhu. Zředěný vodík ve výbojce svítí růžově, ale hranol ukáže jen <b>několik úzkých čar</b>.</p><p>Roku 1859 Kirchhoff a Bunsen zjistili, že každý prvek má vlastní sadu čar, podobně jako člověk otisk prstu. Astronomové tak poznávají složení hvězd a helium objevili na Slunci dřív než na Zemi. Proč čáry leží právě tam, kde leží, nevěděl nikdo.</p>',
 alt:'Souvislé spektrum žárovky a čtyři čáry ve spektru vodíku',cap:'nahoře všechny barvy, dole jen čtyři'},
{h:'Atom, který by neměl existovat',
 p:'<p>Po Rutherfordově pokusu si atom představíme jako malou sluneční soustavu: těžké jádro a kolem obíhající elektron. Obíhající náboj ale podle klasické fyziky <b>vyzařuje</b>. Ztrácel by energii, dráha by se zmenšovala a z dráhy o velikosti Bohrova poloměru by za asi 16 pikosekund spadl do jádra.</p><p>Cestou by navíc svítil postupně se měnící barvou, ne v ostrých čarách. Atomy přitom trvají miliardy let. V klasické představě je tedy chyba.</p>',
 alt:'Elektron po spirále padá do jádra a vyzařuje vlny',cap:'takhle by to dopadlo podle klasické fyziky'},
{h:'Struna hraje jen některé tóny',
 p:'<p>Kytarová struna je na obou koncích upevněná. Udrží se na ní jen takové vlnění, kdy se na její délku vejde <b>celý počet půlvln</b>: jedna, dvě, tři… Proto struna vydává základní tón a jeho vyšší harmonické, nic mezi tím.</p><p>Podmínka na okrajích tak z mnoha možností vybere jen některé. Roku 1924 Louis de Broglie navrhl, že i elektron má vlnovou délku <i>λ</i> = <i>h</i> / (<i>mv</i>). O tři roky později ji potvrdil ohyb elektronů na krystalu.</p>',
 alt:'Tři stojaté vlny na struně s jednou, dvěma a třemi půlvlnami',cap:'stojaté vlny na struně'}],
introNext:'A co když je elektron v atomu taková vlna? Struna má konce, dráha kolem jádra ne. Vlna na ní musí po jednom oběhu navázat sama na sebe, takže se na obvod musí vejít <mark>celý počet vlnových délek</mark>. Vyzkoušejte, co to udělá s atomem.',
introCv:{bulb:'žárovka',hydrogen:'vodíková výbojka',radiates:'elektron vyzařuje',falls:'a padá do jádra',half:n=>n+(n===1?' půlvlna':' půlvlny')},
title:'Proč vodík svítí jen některými barvami?',
foot1:'Stojatá vlna a čáry vodíku · interaktivní doplněk výuky pro střední školy. Vydáno pod licencí <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.cs" target="_blank" rel="noopener license">Creative Commons Uveďte původ-Neužívejte komerčně-Zachovejte licenci 4.0 (CC BY-NC-SA 4.0)</a>.',
foot2:'Podněty a připomínky pište autorovi na matej.forman at gmail.com. Vlnové délky čar lze ověřit v databázi NIST Atomic Spectra Database.',
bWave:'Vlna na dráze',bJump:'Skoky a čáry',lR:'Poloměr dráhy',bRec:'Zapsat hladinu',lFrom:'Skok z n =',lTo:'na n =',bGo:'Přeskočit',bPause:'Pozastavit',bPlay:'Spustit',bReset:'Začít znovu',
metaWave:'atom vodíku: 1 proton + 1 elektron',metaJump:'skok dolů = jeden foton',
hintWave:'slabé čáry: 12 oběhů vlny · silná: co z nich po složení zbude · klik pozastaví',
hintJump:'klik do obrázku pozastaví',
capWave:'<p class="s-caption">Elektron na dráze kolem protonu má <b>vlnovou délku</b>, kterou určuje jeho rychlost, a ta zase poloměr dráhy. Když se vlna po jednom oběhu <b>nenaváže sama na sebe</b>, další oběhy ji postupně vyruší.</p><p class="s-caption">Zůstane jen tam, kde se na obvod vejde <b>celý počet vln</b>. Skládání 12 oběhů ukazuje tuto podmínku, není to záznam skutečného pohybu v čase. Vlna pak stojí na místě jako na struně.</p>',
capJump:'<p class="s-caption">Elektron přeskočí z vyšší hladiny na nižší a <b>rozdíl energií</b> odnese jeden foton. Čím větší skok, tím kratší vlnová délka.</p><p class="s-caption">Horní pás ukazuje čtyři nejvýraznější viditelné čáry vodíkové výbojky. Najděte skoky, které je vytvoří. Barvy na obrazovce jsou jen orientační.</p>',
leg:[['#2c5fd6','vlna elektronu',1],['#e5483b','jádro (proton)',1],['#ffe36e','právě nalezená hladina',0]],
taskTitle:'Co máte udělat',
tasks:['Posuňte <b>Poloměr dráhy</b> tak, aby se vlna uzavřela s <b>jednou</b> vlnou na obvodu, a stiskněte <b>Zapsat hladinu</b>.','Zapište prvních šest hladin <b>n = 1 až 6</b> (je jich nekonečně mnoho). Všimněte si, jak rostou poloměry.','Přepněte na <b>Skoky a čáry</b> a vyrobte čtyři nejvýraznější viditelné čáry vodíku.','Zjistěte, co mají tyto čtyři skoky společného.','Vysvětlete, proč elektron nespadne do jádra.'],
q1:{q:'Co mají tyto čtyři viditelné čáry společného?',ok:1,a:['začínají na stejné hladině','končí na hladině n = 2','mají stejný rozdíl energií'],
 fb:['Začínají na čtyřech různých hladinách: 3, 4, 5 a 6. Zkuste jinou možnost.','Správně. Skoky na n = 1 dávají ultrafialové záření, skoky na n = 3 infračervené. Vyzkoušejte je.','Kdyby měly stejný rozdíl energií, měly by stejnou barvu. Zkuste jinou možnost.']},
q2:{q:'Proč elektron z hladiny n = 1 nespadne ještě níž, do jádra?',ok:2,a:['jádro ho odpuzuje','obíhá tak rychle, že ho nic nezpomalí','menší dráha, na kterou by se vešla celá vlna, není'],
 fb:['Proton je kladný a elektron záporný, takže se přitahují. Zkuste jinou možnost.','Podle klasické fyziky by obíhající náboj vyzařoval, ztrácel energii a spadl. Zkuste jinou možnost.','Správně. Na menší dráhu se nevejde ani jedna celá vlna, takže n = 1 je nejnižší možný stav.']},
taskDone:'✓ Hotovo. Vodík je rozluštěn',
story:'<p><mark>Energie elektronu v atomu může mít jen některé hodnoty.</mark> Proto vodík vyzařuje jen některé barvy.</p><p>Švýcarský učitel matematiky Johann Balmer (1825–1898) našel roku 1885 v Ångströmových měřeních čtyř čar vzorec, aniž by tušil, proč platí. Bohr ho roku 1913 odvodil z dovolených drah a de Broglie roku 1924 přidal vlnu.</p><p>Obrázek vlny na kružnici je ale jen první krok. Roku 1926 Schrödinger ukázal, že elektron nemá žádnou dráhu: jeho stojatá vlna vyplňuje celý prostor kolem jádra (orbitaly). Hladiny energie vodíku přitom vyjdou stejně.</p>',
model:'Používáme zjednodušený historický model atomu (Bohr a de Broglie), který pomáhá pochopit, proč vznikají oddělené energetické hladiny. Skutečný elektron v atomu nemá určenou kruhovou dráhu a vlna v obrázku není jeho mechanické kmitání.',
lScale:'Hladiny v měřítku',
series:{1:'Skoky na n = 1 tvoří <b>Lymanovu sérii</b> (ultrafialová).',2:'Skoky na n = 2 tvoří <b>Balmerovu sérii</b> (viditelná a blízká ultrafialová).',3:'Skoky na n = 3 tvoří <b>Paschenovu sérii</b> (infračervená).'},
tab:{r:'poloměr / a₀',e:'energie (eV)',balmer:'Balmer 1885 (nm, vzduch)',model:'z hladin (nm, vakuum)',note:'Stejný výsledek dvěma cestami: z dat a z teorie. Malý rozdíl je hlavně tím, že ve vzduchu jsou vlnové délky o něco kratší.'},
q7:{q:'Dokážete předpovědět poloměr sedmé dráhy, aniž byste ho změřili?',ok:1,a:['42 a₀','49 a₀','64 a₀'],fb:['Rozdíly mezi poloměry nejsou stejné. Podívejte se, jak poloměr souvisí s n.','Správně: r = n² · a₀.','To je poloměr osmé dráhy. Zkuste to znovu.']},
balmer:'<p><b>Balmerův vzorec</b> λ = 364,56 nm · n² / (n² − 4) popisuje stejné čáry, jaké jste právě spočítali z hladin. Dál pokračuje: n = 7, 8, 9 … až k mezi série 364,6 nm.</p>',
ion:'<h3>Proč je energie záporná?</h3><ul><li>Nulovou energii má volný elektron v klidu nekonečně daleko od jádra.</li><li>Záporná energie znamená, že je elektron <b>vázaný</b>.</li><li>K odtržení musíme energii dodat: ze základního stavu asi <b>13,6 eV</b>. Tomu říkáme <b>ionizace</b>.</li><li>Oddělené hodnoty má jen vázaný elektron. Nad nulou může mít energii libovolnou.</li></ul>',
cmp:'<h3>Otázka navíc</h3><p>Skoky 2 → 1, 3 → 2 a 4 → 3 jsou vždy o jednu hladinu. Proč nevznikne pokaždé stejný foton?</p><details><summary>Ukázat odpověď</summary><p>Hladiny nejsou od sebe stejně daleko. 2 → 1: 10,20 eV (122 nm). 3 → 2: 1,89 eV (656 nm). 4 → 3: 0,66 eV (asi 1875 nm).</p></details>',
fmWave:o=>`<div class="fm-row"><span class="it">n</span><span class="c-blue"><i>λ</i><sub>e</sub></span><span>= 2π<i>r</i></span></div>
<div class="fm-row sub"><span><i>r</i> = ${o.r0} · <i>a</i>₀ = ${o.r} nm</span></div>
<div class="fm-row sub"><span>vln na obvodu: √(<i>r</i>/<i>a</i>₀) =</span><b class="res" style="font-weight:400">${o.x}</b></div>
<p class="fm-text">${o.n?`<b>Vlna se uzavřela, n = ${o.n}.</b> Energie E = −13,6 eV / ${o.n}² = <b>${o.E} eV</b>.`:'Počet vln není celé číslo: na této dráze elektron být nemůže.'}</p>
<dl class="fm-legend"><dt>λ<sub>e</sub></dt><dd>vlnová délka elektronu, λ<sub>e</sub> = h/(mv)</dd><dt>r</dt><dd>poloměr dráhy</dd><dt>a<sub>0</sub></dt><dd>Bohrův poloměr, 0,0529 nm</dd><dt>n</dt><dd>celé číslo: 1, 2, 3 …</dd></dl>
<p class="fm-note">Model: Bohrova kruhová dráha s de Broglieho vlnou. Rychlost plyne z rovnováhy elektrické a odstředivé síly. Kresba poloměrů ani hladin není v měřítku.</p>`,
fmJump:o=>`<div class="fm-row"><span class="it">λ<sub>γ</sub></span><span>=</span><span class="frac"><span class="num"><i>h c</i></span><span class="den"><i>E</i><sub>z</sub> − <i>E</i><sub>na</sub></span></span></div>
${o?`<div class="fm-row sub"><span>${o.a} → ${o.b}:</span><span class="frac"><span class="num">1240 eV·nm</span><span class="den">(${o.Ea}) − (${o.Eb}) eV</span></span><span>=</span><b class="res" style="font-weight:400">${o.l} nm</b></div>
<p class="fm-text">Foton odnese <b>${o.dE} eV</b>. ${o.series}</p>`:'<p class="fm-text">Vyberte, odkud a kam má elektron skočit, a stiskněte Přeskočit.</p>'}
<dl class="fm-legend"><dt>λ<sub>γ</sub></dt><dd>vlnová délka fotonu</dd><dt>E<sub>z</sub>, E<sub>na</sub></dt><dd>energie horní a dolní hladiny, E = −13,6 eV / n²</dd><dt>h c</dt><dd>Planckova konstanta krát rychlost světla, 1240 eV·nm</dd></dl>
<p class="fm-note">Vlnové délky platí ve vakuu, ve vzduchu jsou asi o 0,1 až 0,2 nm kratší. Jemná struktura čar je zanedbána.</p>`,
cv:{free:'nad 0 eV: volný elektron, libovolná energie',waves:v=>`vln na obvodu: ${v}`,fits:'vlna navazuje: stojatá vlna',cancels:'nenavazuje: oběhy se ruší',energy:'energie (eV)',needLevels:'nejdřív zapište hladiny',lamp:'výbojka',yours:'vaše skoky',uv:'ultrafialová',ir:'IČ'}
};
