/* Spor s Vídní – české texty. Měňte jen texty, klíče a pořadí se shodují s texty-en.js. */
const TX={
LOCALE:'cs-CZ',
back:'← Výukové simulace',
h1:'Spor s Vídní: kdo vidí záblesky?',
lead:'Rok 1927. Cambridge a Vídeň počítají okem záblesky na stínítku, ale vycházejí jim různá čísla. Zkuste si sami, jak se i poctivému pozorovateli výsledek ohýbá podle toho, co čeká.',
introTitle:'Než začnete',
intro:[
{h:'Jak se rozbíjí jádro',
 p:'<p>Roku 1919 Rutherford ostřeloval dusík částicemi α z radioaktivního zdroje a zjistil, že z některých jader vylétne <b>proton</b>. Poprvé tak někdo záměrně rozbil atomové jádro.</p><p>Proton není vidět. Když ale dopadne na stínítko ze sulfidu zinečnatého, vznikne nepatrný <b>záblesk</b>. Kolik záblesků, tolik zasažených jader. Ze záblesků se tak usuzovalo, z čeho a jak je jádro složeno.</p>',
 alt:'Částice alfa z radia dopadají na dusík, vyražené protony dělají záblesky na stínítku',cap:'částice α → terčík → protony → záblesky na stínítku'},
{h:'Jediným přístrojem bylo oko',
 p:'<p>Pozorovatel seděl v zatemněné místnosti, nejdřív si nechal oči přivyknout tmě a pak se díval mikroskopem na stínítko. Každý záblesk, který uviděl, započítal.</p><p>Záblesky od protonů byly velmi slabé, na hranici viditelnosti. Po chvíli se oči unavily, a proto se pozorovatelé střídali. <b>Žádný záznam nezůstal</b>: co bylo a co nebylo záblesk, rozhodl v tu chvíli člověk a zpětně to nešlo zkontrolovat.</p>',
 alt:'Tmavé zorné pole mikroskopu se slabými a jasnějšími záblesky',cap:'byl to záblesk, nebo se vám to jen zdálo?'},
{h:'Stejný pokus, jiné výsledky',
 p:'<p>V Cambridge (Rutherford a Chadwick) vyrážely protony jen z několika lehkých prvků, například z boru, dusíku nebo hliníku. Od roku 1923 ale Hans Pettersson a Gerhard Kirsch ve Vídni hlásili, že protony dostávají i z <b>uhlíku, kyslíku a dalších prvků</b>, a že jich je mnohem víc.</p><p>Nešlo o drobnost. Kdyby měla pravdu Vídeň, byla by cambridgeská představa o stavbě jádra špatně. Obě laboratoře byly zkušené, používaly stejnou metodu a každá byla přesvědčena, že chybu dělá ta druhá. Spor trval několik let.</p>',
 alt:'Tabulka prvků, u kterých Cambridge a Vídeň hlásily vyražené protony',cap:'kde kdo viděl protony (zjednodušeno)'}],
introNext:'Dvě poctivé skupiny, stejný pokus a různá data. <mark>Kde může být příčina?</mark> Zkuste si sami počítat záblesky.',
introCv:{source:'zdroj',target:'dusík',screen:'stínítko',proton:'proton',weak:'slabý?',bright:'jasný?',cambridge:'Cambridge',vienna:'Vídeň',legend:'barevně: „z tohoto prvku létají protony“'},
title:'Počítání záblesků očima',
foot1:'Spor s Vídní · interaktivní doplněk výuky pro střední školy. Vydáno pod licencí <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.cs" target="_blank" rel="noopener license">Creative Commons Uveďte původ-Zachovejte licenci 4.0 (CC BY-SA 4.0)</a>.',
foot2:'Podněty a připomínky pište autorovi na matej.forman at gmail.com. Příběh podle knihy B. Cathcarta The Fly in the Cathedral (2004).',
bSolo:'Zkuste sami',bGroup:'Skupina pozorovatelů',lCond:'Co vám řeknou',oBlind:'nic (naslepo)',oTold:'čekejte asi 20 záblesků',
bGo:'Spustit pokus (20 s)',lN:'Pozorovatelů',lB:'Síla očekávání',bAgain:'Nový pokus',bReset:'Smazat výsledky',
hintSolo:'klikněte do obrázku nebo stiskněte mezerník při každém záblesku',
metaSolo:'jeden pokus trvá 20 s',
metaGroup:n=>n+' pozorovatelů · stejné záblesky pro všechny',
capSolo:'<p class="s-caption">V tmavém zorném poli se objevují <b>jasné záblesky</b> (pravé rozpady) a mezi nimi <b>slabé zášlehy</b>, které vznikají jinak: únavou oka, nečistotami ve stínítku, rozptýleným světlem. Hranice mezi nimi není ostrá.</p><p class="s-caption">Spusťte pokus dvakrát: jednou naslepo, podruhé s očekáváním. Pravých záblesků je pokaždé stejně, jen kdy přijdou, se mění. Co z toho napočítáte?</p>',
capGroup:'<p class="s-caption">Každý bod je jeden pozorovatel, všichni vidí <b>tytéž záblesky</b>. Liší se jen tím, jak jasný záblesk ještě započítají (jejich <b>práh</b>). Kdo čeká hodně, práh si bezděčně sníží a začne počítat i slabé zášlehy.</p><p class="s-caption">Zeleně je skutečný počet pravých záblesků. Automatický čítač má práh pevný a očekávání ho nezajímá.</p>',
legSolo:[['#d9ffb0','jasný záblesk (pravý rozpad)',1],['#8a9a7a','slabý zášleh (šum)',1]],
legGroup:[['#e5483b','s očekáváním (Vídeň)',1],['#2c5fd6','naslepo (Cambridge)',1],['#7d8493','automatický čítač',0]],
taskTitle:'Co máte udělat',
tasks:['Spusťte pokus <b>naslepo</b> (nic vám neřeknou) a počítejte záblesky.','Spusťte pokus <b>s očekáváním</b> („čekejte asi 20“) a počítejte znovu.','Přepněte na <b>Skupinu pozorovatelů</b> a porovnejte červené a modré body.','Posuňte <b>Sílu očekávání</b> na nulu. Co se stane s rozdílem?','Vyberte níže, jak byste předešli rozdílům v naměřených datech.'],
quiz:['pozorovatelé nesmí znát očekávaný výsledek','dát pozorovatelům větší mikroskop','počítat déle než hodinu'],
quizFb:['Správně. Přesně to udělal Chadwick.','Mikroskop jasnost záblesků nezmění, a spor se tím nevyřešil: Chadwick to v Cambridgi zkusil a nic se nezměnilo. Zkuste jinou možnost.','Delší počítání unavuje oči a práh se tím jen posouvá. Zkuste jinou možnost.'],
taskDone:'✓ Hotovo. Takhle se spor skončil',
story:'<p>Cambridge (Rutherford a Chadwick) našel rozbití jader jen u několika lehkých prvků. Vídeňská skupina (Pettersson a Kirsch) hlásila úspěch u skoro všech a ještě radila, ať Cambridge zkusí lepší mikroskop. Chadwick nejdřív prověřil vlastní pozorovatele: asi 30 studentů, a výsledky potvrdil. Pak odjel do Vídně a zjistil, že záblesky tam počítají tři ženy, které <mark>předem věděly, jaký výsledek se čeká</mark>. Když jim tuto informaci utajil, vídeňská čísla se změnila a shodla se s cambridgeskými.</p><p>Nikdo tu nepodváděl. Očekávání ovlivňuje, co ještě považujeme za signál. Proto se dnes používá <b>slepý pokus</b> a hlavně <b>automatické čítače</b>, které práh nemění. Právě spor s Vídní patřil k důvodům, proč Cavendish začal vyvíjet elektrické počítání částic.</p>',
fm:o=>`<div class="fm-row"><span class="it">N</span><span>≈</span><span class="c-green"><i>N</i><sub>p</sub></span><span>·</span><span><i>P</i><sub>p</sub>(θ)</span><span>+</span><span class="c-red"><i>N</i><sub>š</sub></span><span>·</span><span><i>P</i><sub>š</sub>(θ)</span></div>
<div class="fm-row sub"><span>naslepo, θ = ${o.tb}:</span><span>${o.NT}·${o.pb} + ${o.NN}·${o.sb} =</span><b class="res" style="font-weight:400">${o.eb}</b></div>
<div class="fm-row sub"><span>s očekáváním, θ = ${o.tt}:</span><span>${o.NT}·${o.pt} + ${o.NN}·${o.st} =</span><b class="res" style="font-weight:400">${o.et}</b></div>
<p class="fm-text">Očekávání snižuje práh θ o <i>β</i>·0,25 (teď <i>β</i> = ${o.beta}). Slabé zášlehy, které naslepo propadnou, se pak začnou počítat.</p>
<dl class="fm-legend"><dt>N</dt><dd>očekávaný počet započítaných záblesků</dd><dt>N<sub>p</sub></dt><dd>pravé záblesky (${o.NT})</dd><dt>N<sub>š</sub></dt><dd>slabé zášlehy (${o.NN})</dd><dt>θ</dt><dd>práh: nejslabší jas, který pozorovatel ještě počítá</dd><dt>P</dt><dd>podíl záblesků jasnějších než θ</dd></dl>
<p class="fm-note">Model: jas pravých záblesků kolísá kolem 0,55, jas šumu kolem 0,28 (stupnice 0 až 1). Pozorovatelé se liší prahem asi o 0,05. Čísla jsou ilustrační, ne historická měření.</p>`,
cv:{eye:'zorné pole mikroskopu',start:'stiskněte „Spustit pokus“',
 told:n=>`Pettersson vám řekl:\n„Čekejte asi ${n} záblesků.“`,blindMsg:'Nikdo vám nic neřekl.\nPočítejte, co uvidíte.',
 count:n=>'napočítáno: '+n,
 truth:(nt,noise,real,none)=>`Ve skutečnosti: ${nt} pravých záblesků.\nZ vašich: pravých ${real}, šumu ${noise}, naprázdno ${none}.`,
 tableHead:'Vaše pokusy:',condT:'s očekáváním',condB:'naslepo',row:(c,r,n,z)=>`napočítáno ${c} (pravé ${r}, šum ${n}, naprázdno ${z})`,noTrials:'zatím žádný pokus',
 yAxis:'napočítané záblesky',trueLine:n=>'pravý počet = '+n,expLine:n=>'očekávání = '+n,
 colT:'s očekáváním\n(Vídeň)',colB:'naslepo\n(Cambridge)',colA:'automatický\nčítač',mean:s=>'průměr '+s,autoV:n=>String(n)}
};
