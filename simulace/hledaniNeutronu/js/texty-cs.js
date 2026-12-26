/* Hledání neutronu – české texty. Měňte jen texty, klíče a pořadí se shodují s texty-en.js. */
const TX={
LOCALE:'cs-CZ',
back:'← Výukové simulace',
h1:'Hledání neutronu',
lead:'Leden 1932. Joliotovi-Curieovi ukázali, že neznámé záření z berylia vyráží protony z parafínu. Podle nich jde o záření gama o energii 55 MeV. Chadwickovi to přijde nesmyslné. Zkuste jeho cestu: změřit, co záření dělá, a spočítat, co to může být.',
introTitle:'Než začnete',
intro:[
{h:'V jádře něco nesedí',
 p:'<p>Vodíkové jádro, proton, má náboj +1 a hmotnost zhruba 1 u. Helium má ale náboj <b>+2</b> a hmotnost <b>4 u</b>, uhlík náboj +6 a hmotnost 12 u. Jádra jsou asi dvakrát těžší, než by odpovídalo počtu protonů.</p><p>Co tvoří zbytek? Jedna představa byla, že v jádře sedí další protony i s elektrony, které jejich náboj ruší. Rutherford roku 1920 navrhl, že proton a elektron mohou být spojeny v jedinou částici. Nikdo ji ale nenašel.</p>',
 alt:'Jádra vodíku, helia a uhlíku s protony a neznámým zbytkem hmotnosti',cap:'červeně protony, otazník = chybějící hmotnost'},
{h:'Záření, které projde olovem',
 p:'<p>Roku 1930 Walther Bothe a Herbert Becker ostřelovali beryllium částicemi α z polonia. Vzniklo záření, které prošlo i <b>několika centimetry olova</b>. Považovali ho za záření gama.</p><p>Irène a Frédéric Joliot-Curieovi mu pak postavili do cesty parafín, látku plnou vodíku. Vylétaly z něj <b>rychlé protony</b>. Samo záření přitom v přístrojích žádnou stopu nenechávalo: bylo vidět jen to, co vyrazí.</p>',
 alt:'Záření z berylia projde olovem a vyrazí protony z parafínu',cap:'neviditelné záření prozradí až to, do čeho narazí'},
{h:'Kulečník s neviditelnou koulí',
 p:'<p>Jak poznat něco, co nevidíte? Podle toho, <b>jak rozkutálí ostatní</b>. Když koule narazí čelně do stejně těžké, zastaví se a druhá převezme celou její rychlost. Od mnohem těžší se odrazí a ta se pohne jen pomalu.</p><p>Energie vyraženého jádra tak v sobě nese informaci o tom, co do něj narazilo. Jedno měření nestačí, protože neznáte ani hmotnost, ani energii neznámé „koule“. Dvě různé terče už ano.</p>',
 alt:'Čelní srážka se stejně těžkou a s mnohem těžší koulí',cap:'nahoře stejné hmotnosti, dole čtyřikrát těžší cíl'}],
introNext:'Přesně to můžete udělat: nechat neznámé záření narážet do vodíku a do dusíku, změřit, jak rychle odlétají, a ptát se, <mark>co to muselo být</mark>.',
introCv:{charge:'náboj',mass:'hmotnost',lead:'olovo',paraffin:'parafín',proton:'protony',same:'stejně těžké',heavy:'těžší cíl'},
title:'Co vyráží protony z parafínu?',
foot1:'Hledání neutronu · interaktivní doplněk výuky pro střední školy. Vydáno pod licencí <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.cs" target="_blank" rel="noopener license">Creative Commons Uveďte původ-Zachovejte licenci 4.0 (CC BY-SA 4.0)</a>.',
foot2:'Podněty a připomínky pište autorovi na matej.forman at gmail.com. Příběh podle knihy B. Cathcarta The Fly in the Cathedral (2004).',
bH:'Cíl: parafín (vodík)',bN:'Cíl: dusík',lE:'Fólie zastaví do',bRec:'Zapsat maximum',lM:'Hmotnost částice',bReset:'Začít znovu',
meta:'polonium + berylium → neznámé záření',
hint:'čítač ukazuje počet zásahů za posledních 10 s',
cap:'<p class="s-caption">Α částice z polonia dopadají na berylium a vzniká <b>neznámé záření</b>. Dopadá na cíl a <b>vyráží z něj jádra</b> (zpětný ráz). Hliníková fólie je zastaví, pokud mají energii menší než zvolená. Počet zásahů klesne na nulu těsně nad <b>největší energií zpětného rázu</b>.</p><p class="s-caption">Z největší energie a hmotnosti jádra se dá spočítat, <b>jakou energii muselo záření mít</b>. Pokud je to správná hypotéza, musí z vodíku i z dusíku vyjít totéž.</p>',
leg:[['#e5483b','zpětný ráz protonu (vodík)',1],['#2c5fd6','zpětný ráz jádra dusíku',1],['#9aa0ad','neznámé záření',1]],
taskTitle:'Co máte udělat',
tasks:['Vyberte <b>parafín (vodík)</b>, zvyšujte tloušťku fólie, až čítač ukáže nulu, a stiskněte <b>Zapsat maximum</b>.','Totéž pro <b>dusík</b>.','Přečtěte si vpravo dole, jakou energii by musel mít <b>foton</b>. Vyjde z obou cílů totéž?','Posuňte <b>Hmotnost částice</b> tak, aby se obě křivky protly.','Vyberte níže, co z výsledků vyplývá o náboji záření. Náboj je:'],
recBad:'Pozor: zapsaná hodnota není přesná. Čítač musí ukazovat nulu těsně nad hranicí, kde se ještě objeví zásahy.',
quiz:['záporný, jako elektron','kladný, jako proton','žádný: jinak by ho jádra a elektrony brzdily'],
quizFb:['Záporný náboj by záření v parafínu a vzduchu rychle brzdil a odklonil. Zkuste jinou možnost.','Kladná částice by byla odpuzována jádry a v hmotě by se zastavila. Zkuste jinou možnost.','Správně. Částice těžká jako proton, ale bez náboje, snadno proniká hmotou a naráží přímo na jádra.'],
taskDone:'✓ Hotovo. Objev neutronu',
story:'<p>Obě hypotézy dávají jiný výsledek. Pro <b>foton</b> vychází z vodíku asi 55 MeV a z dusíku kolem 100 MeV, tedy dvě různé hodnoty a obě obrovské. Beryliové jádro zasažené α částicí o 5,3 MeV by takový foton nikdy nevydalo. Pro <mark>částici o hmotnosti zhruba jednoho protonu</mark> vyjdou z obou cílů stejné asi 6 MeV.</p><p>Chadwick tak za asi tři týdny dokázal, že záření tvoří <b>neutrální částice o hmotnosti protonu</b>. Rutherford ji předpovídal už roku 1920. Reakce je ⁴He + ⁹Be → ¹²C + n. Dne 17. února 1932 odeslal Chadwick do Nature zprávu „Možná existence neutronu“ a roku 1935 dostal Nobelovu cenu.</p>',
tH:'vodík',tN:'dusík',
fm:o=>`<div class="fm-row"><span class="it">E</span><span>=</span><span class="c-red"><i>E</i><sub>R</sub></span><span class="frac"><span class="num">(<i>m</i> + <i>M</i>)²</span><span class="den">4 <i>m</i> <i>M</i></span></span></div>
${o.rows}
<p class="fm-text">${o.ph}</p>
<dl class="fm-legend"><dt>E<sub>R</sub></dt><dd>největší naměřená energie zpětného rázu</dd><dt>M</dt><dd>hmotnost cílového jádra (vodík 1,008 u, dusík 14,003 u)</dd><dt>m</dt><dd>hmotnost neznámé částice (hypotéza)</dd><dt>E</dt><dd>energie, kterou musela mít, aby to způsobila</dd></dl>
<p class="fm-note">Model: čelní pružná srážka, nerelativisticky. Naměřená maxima jsou ilustrativní, blízká Chadwickovým (proton asi 5,7 MeV). Pro foton platí <i>E</i><sub>R</sub> = 2<i>E</i>² / (<i>Mc</i>² + 2<i>E</i>).</p>`,
fmPhoton:(a,b)=>`<b>Kdyby to byl foton:</b> z vodíku by potřeboval <span class="c-red">${a} MeV</span>, z dusíku <span class="c-blue">${b} MeV</span>. Dvě různé a navíc obrovské hodnoty.`,
fmNoPhoton:'Zapište maxima pro oba cíle a objeví se vyhodnocení pro foton.',
cv:{unknown:'záření ?',paraffin:'parafín\n(mnoho vodíku)',nitrogen:'dusík\n(plyn)',foil:e=>`fólie\nzastaví do ${e} MeV`,counter:'čítač',per10:'zásahů za 10 s',
 yAxis:'potřebná energie záření (MeV)',xAxis:'hypotéza: hmotnost částice (u)',photon:'foton',needData:'zapište obě maxima',agree:'shoda!',
 measured:'Naměřená maxima:',none:'nezapsáno',photonHead:'Foton by potřeboval:',photonRes:(a,b)=>`z vodíku ${a} MeV\nz dusíku ${b} MeV\n→ rozpor`}
};
