/* The search for the neutron – English texts. Edit only the texts; keys and their order match texty-cs.js. */
const TX={
LOCALE:'en-US',
back:'← Teaching simulations',
h1:'The search for the neutron',
lead:'January 1932. The Joliot-Curies showed that an unknown radiation from beryllium knocks protons out of paraffin. In their view it is gamma radiation of 55 MeV. Chadwick finds that absurd. Follow his path: measure what the radiation does and work out what it can be.',
title:'What knocks protons out of paraffin?',
foot1:'The search for the neutron · an interactive teaching supplement. Published under the <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener license">Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0)</a> licence.',
foot2:'Suggestions and comments are welcome: write to the author at matej.forman at gmail.com. The story follows B. Cathcart, The Fly in the Cathedral (2004).',
bH:'Target: paraffin (hydrogen)',bN:'Target: nitrogen',lE:'Foil stops up to',bRec:'Record the maximum',lM:'Particle mass',bReset:'Start again',
meta:'polonium + beryllium → unknown radiation',
hint:'the counter shows the number of hits in the last 10 s',
cap:'<p class="s-caption">Alpha particles from polonium hit beryllium and an <b>unknown radiation</b> appears. It strikes the target and <b>knocks nuclei out of it</b> (recoil). An aluminium foil stops those with less energy than set. The hit count drops to zero just above the <b>largest recoil energy</b>.</p><p class="s-caption">From the largest energy and the mass of the nucleus you can work out <b>what energy the radiation must have had</b>. If the hypothesis is right, hydrogen and nitrogen must give the same answer.</p>',
leg:[['#e5483b','recoil of a proton (hydrogen)',1],['#2c5fd6','recoil of a nitrogen nucleus',1],['#9aa0ad','unknown radiation',1]],
taskTitle:'What to do',
tasks:['Choose <b>paraffin (hydrogen)</b>, make the foil thicker until the counter shows zero, and press <b>Record the maximum</b>.','Do the same for <b>nitrogen</b>.','Read at the lower right what energy a <b>photon</b> would need. Does it come out the same from both targets?','Move <b>Particle mass</b> until the two curves cross.','Choose below what follows about the charge of the radiation.'],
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
