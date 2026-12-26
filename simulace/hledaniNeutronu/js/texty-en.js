/* The search for the neutron – English texts. Edit only the texts; keys and their order match texty-cs.js. */
const TX={
LOCALE:'en-US',
back:'← Teaching simulations',
h1:'The search for the neutron',
lead:'January 1932. The <button type="button" class="linkb" popovertarget="med-curie">Joliot-Curies</button> showed that an unknown radiation from beryllium knocks protons out of paraffin. In their view it is gamma radiation of 55 MeV. Chadwick finds that absurd. Follow his path: measure what the radiation does and work out what it can be.',
close:'Close',
medal:'<h3>Irène Joliot-Curie (1897–1956)</h3><p>She was the daughter of Marie Curie and Pierre Curie, the discoverers of polonium and radium. In the First World War she worked with her mother on mobile X-ray units at the front, and later at the Radium Institute in Paris, headed by her mother.</p><p>Like her parents, she won a Nobel Prize together with her spouse. She and Frédéric Joliot received the <b>1935 Prize in Chemistry</b> for discovering <b>artificial radioactivity</b>: by bombarding aluminium with α particles they made radioactive phosphorus, which does not occur in nature.</p><p>In the same year Chadwick received the Prize in Physics for discovering the neutron.</p>',
zaver:'<h3>How the story ended: the search for a name</h3><p>On 17 February 1932 James Chadwick sent Nature a short letter, <b>“Possible Existence of a Neutron”</b>. It brought another particle to light: the <b>neutron</b> joined the electron, the proton and the photon. The name of this strange, electrically neutral thing had been decades in the making, though.</p><ul class="casy">'+
'<li><b>1899–1903</b> The word “neutron” appears in the work of William Sutherland and Walther Nernst, meaning a hypothetical neutral pair of positive and negative charge.</li>'+
'<li><b>1920</b> Rutherford predicts a neutral particle made of a proton and an electron.</li>'+
'<li><b>1921</b> The American chemist William Harkins calls it the neutron.</li>'+
'<li><b>1930</b> Wolfgang Pauli gives the same name to a quite different, very light particle that he proposed to explain beta decay.</li>'+
'<li><b>1932</b> Chadwick finds the particle and uses the name neutron for it. Later that year Harkins still considers “neutronium” or “neuton”, which never caught on.</li>'+
'<li><b>Soon after</b> Enrico Fermi calls Pauli’s particle the <b>neutrino</b>, Italian for “little neutral one”.</li>'+
'<li><b>1934</b> Better measurements show that the neutron is heavier than a proton and an electron together. So it is not the two combined but a particle of its own.</li></ul>',
introTitle:'Before you start',
intro:[
{h:'Which particles were known then',
 p:'<p>Today everyone has heard of the neutron. Around 1930, however, physicists knew only the <b>electron</b> (Thomson, 1897), the <b>proton</b> (the hydrogen nucleus, Rutherford around 1919) and the <b>photon</b>, the particle of light (Einstein, 1905).</p><p>The α particle was known too, but it is a helium nucleus, a composite object. There was not a single piece of evidence for anything with the mass of a proton and no charge.</p>',
 alt:'Electron, proton and photon with their charge and mass',cap:'the whole list at the time'},
{h:'Something does not add up in the nucleus',
 p:'<p>The hydrogen nucleus, the proton, has a charge of +1 and a mass of about 1 u. Helium, however, has a charge of <b>+2</b> and a mass of <b>4 u</b>, carbon a charge of +6 and a mass of 12 u. Nuclei are about twice as heavy as their number of protons would suggest.</p><p>What makes up the rest? One idea was that the nucleus holds extra protons together with electrons that cancel their charge. In 1920 Rutherford suggested that a proton and an electron might be bound into a single particle. But nobody had found it.</p>',
 alt:'Nuclei of hydrogen, helium and carbon with protons and the unexplained rest of the mass',cap:'red: protons, question mark: the missing mass'},
{h:'Radiation that passes through lead',
 p:'<p>In 1930 Walther Bothe and Herbert Becker bombarded beryllium with α particles from polonium. Out came a radiation that passed through <b>several centimetres of lead</b>. They took it to be gamma radiation.</p><p><button type="button" class="linkb" popovertarget="med-curie">Irène and Frédéric Joliot-Curie</button> then put paraffin, a substance full of hydrogen, in its way. <b>Fast protons</b> flew out. The radiation itself left no trace in the instruments: only what it knocked out could be seen.</p>',
 alt:'Radiation from beryllium passes through lead and knocks protons out of paraffin',cap:'the invisible radiation shows itself by what it hits'},
{h:'Billiards with an invisible ball',
 p:'<p>How do you identify something you cannot see? By <b>how it sends other things rolling</b>. A ball that hits one of equal mass head-on stops, and the other takes over all its speed. It bounces back off a much heavier one, which moves only slowly.</p><p>The energy of a recoiling nucleus therefore tells you something about what hit it. One measurement is not enough, because you know neither the mass nor the energy of the unknown “ball”. Two different targets will do.</p>',
 alt:'Head-on collisions with a ball of equal mass and with a much heavier one',cap:'top: equal masses, bottom: a target four times heavier'}],
introNext:'You can do exactly that: let the unknown radiation hit hydrogen and nitrogen, measure how fast they fly off and ask <mark>what it must have been</mark>.',
introCv:{electron:'electron',protonOne:'proton',photon:'photon',q:'charge',m:['mass 0.0005 u','mass 1 u','massless'],charge:'charge',mass:'mass',lead:'lead',paraffin:'paraffin',proton:'protons',same:'equal masses',heavy:'heavier target'},
title:'What knocks protons out of paraffin?',
foot1:'The search for the neutron · an interactive teaching supplement. Published under the <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener license">Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0)</a> licence.',
foot2:'Suggestions and comments are welcome: write to the author at matej.forman at gmail.com. The story follows B. Cathcart, The Fly in the Cathedral (2004).',
bH:'Target: paraffin (hydrogen)',bN:'Target: nitrogen',lE:'Foil stops up to',bRec:'Record the maximum',lM:'Particle mass',bReset:'Start again',
meta:'polonium + beryllium → unknown radiation',
hint:'the counter shows the number of hits in the last 10 s',
cap:'<p class="s-caption">Alpha particles from polonium hit beryllium and an <b>unknown radiation</b> appears. It strikes the target and <b>knocks nuclei out of it</b> (recoil). An aluminium foil stops those with less energy than set. The hit count drops to zero just above the <b>largest recoil energy</b>.</p><p class="s-caption">From the largest energy and the mass of the nucleus you can work out <b>what energy the radiation must have had</b>. If the hypothesis is right, hydrogen and nitrogen must give the same answer.</p>',
leg:[['#e5483b','recoil of a proton (hydrogen)',1],['#2c5fd6','recoil of a nitrogen nucleus',1],['#9aa0ad','unknown radiation',1]],
taskTitle:'What to do',
tasks:['Choose <b>paraffin (hydrogen)</b>, make the foil thicker until the counter shows zero, and press <b>Record the maximum</b>.','Do the same for <b>nitrogen</b>.','Read at the lower right what energy a <b>photon</b> would need. Does it come out the same from both targets?','Move <b>Particle mass</b> until the two curves cross.','Choose below what the results tell us about the charge of the radiation. The charge is:'],
recBad:'Careful: the recorded value is not accurate. The counter must show zero just above the limit where hits still appear.',
quiz:['negative, like an electron','positive, like a proton','none: otherwise nuclei and electrons would slow it down'],
quizFb:['A negative charge would quickly slow and deflect the radiation in paraffin and air. Try another option.','A positive particle would be repelled by nuclei and stopped in matter. Try another option.','Correct. A particle as heavy as a proton but with no charge passes through matter easily and hits nuclei directly.'],
taskDone:'✓ Done. The discovery of the neutron',
story:'<p>The two hypotheses give different results. For a <b>photon</b>, hydrogen gives about 55 MeV and nitrogen about 100 MeV: two different values, both enormous. A beryllium nucleus hit by a 5.3 MeV alpha particle could never emit such a photon. For a <mark>particle with a mass of about one proton</mark>, both targets give the same value of about 6 MeV.</p><p>In about three weeks Chadwick showed that the radiation consists of <b>neutral particles with the mass of a proton</b>. Rutherford had predicted such a particle as early as 1920. The reaction is ⁴He + ⁹Be → ¹²C + n. On 17 February 1932 Chadwick sent Nature a note, “Possible Existence of a Neutron”, and in 1935 he received the Nobel Prize.</p>',
tH:'hydrogen',tN:'nitrogen',
fm:o=>`<div class="fm-row"><span class="it">E</span><span>=</span><span class="c-red"><i>E</i><sub>R</sub></span><span class="frac"><span class="num">(<i>m</i> + <i>M</i>)²</span><span class="den">4 <i>m</i> <i>M</i></span></span></div>
${o.rows}
<p class="fm-text">${o.ph}</p>
<dl class="fm-legend"><dt>E<sub>R</sub></dt><dd>largest measured recoil energy</dd><dt>M</dt><dd>mass of the target nucleus (hydrogen 1.008 u, nitrogen 14.003 u)</dd><dt>m</dt><dd>mass of the unknown particle (hypothesis)</dd><dt>E</dt><dd>energy it must have had to cause this</dd></dl>
<p class="fm-note">Model: head-on elastic collision, non-relativistic. The measured maxima are illustrative, close to Chadwick’s (proton about 5.7 MeV). For a photon, <i>E</i><sub>R</sub> = 2<i>E</i>² / (<i>Mc</i>² + 2<i>E</i>).</p>`,
fmPhoton:(a,b)=>`<b>If it were a photon:</b> from hydrogen it would need <span class="c-red">${a} MeV</span>, from nitrogen <span class="c-blue">${b} MeV</span>. Two different values, and both enormous.`,
fmNoPhoton:'Record the maxima for both targets and the evaluation for a photon will appear.',
cv:{unknown:'radiation ?',paraffin:'paraffin\n(lots of hydrogen)',nitrogen:'nitrogen\n(gas)',foil:e=>`foil\nstops up to ${e} MeV`,counter:'counter',per10:'hits per 10 s',
 yAxis:'required radiation energy (MeV)',xAxis:'hypothesis: particle mass (u)',photon:'photon',needData:'record both maxima',agree:'agreement!',
 measured:'Measured maxima:',none:'not recorded',photonHead:'A photon would need:',photonRes:(a,b)=>`from hydrogen ${a} MeV\nfrom nitrogen ${b} MeV\n→ contradiction`}
};
