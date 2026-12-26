/* Standing waves and the lines of hydrogen – English texts. Edit only the texts; keys and order match texty-cs.js. */
const TX={
LOCALE:'en-GB',
back:'← Teaching simulations',
h1:'Standing waves and the lines of hydrogen',
lead:'Rutherford found the nucleus, but two puzzles remained: why do electrons not fall in, and why does hydrogen glow in only a few colours? Both have the same solution.',
introTitle:'Before you start',
intro:[
{h:'The bar code of the elements',
 p:'<p>The hot filament of a bulb glows in all colours. Split its light with a prism and you see an unbroken rainbow. Thin hydrogen gas in a discharge lamp glows pink, but the prism shows only <b>a few narrow lines</b>.</p><p>In 1859 Kirchhoff and Bunsen found that every element has its own set of lines, much like a fingerprint. This is how astronomers learn what stars are made of, and helium was found on the Sun before it was found on Earth. Why the lines lie exactly where they do, nobody knew.</p>',
 alt:'The continuous spectrum of a bulb and the four lines in the spectrum of hydrogen',cap:'all colours above, only four below'},
{h:'An atom that should not exist',
 p:'<p>After Rutherford’s experiment we picture the atom as a tiny solar system: a heavy nucleus with an electron circling it. In classical physics, however, a circling charge <b>radiates</b>. It would lose energy, its orbit would shrink and in about 16 picoseconds it would fall into the nucleus.</p><p>On the way it would glow in a gradually changing colour, not in sharp lines. Yet atoms last for billions of years. So something is wrong with the classical picture.</p>',
 alt:'An electron spirals into the nucleus, giving off waves',cap:'what classical physics predicts'},
{h:'A string plays only certain notes',
 p:'<p>A guitar string is fixed at both ends. The only vibrations that last on it are those where a <b>whole number of half-waves</b> fits its length: one, two, three… That is why a string sounds its fundamental note and the higher harmonics, and nothing in between.</p><p>The condition at the ends picks just a few out of many possibilities. In 1924 Louis de Broglie proposed that an electron too has a wavelength, <i>λ</i> = <i>h</i> / (<i>mv</i>). Three years later the diffraction of electrons by a crystal confirmed it.</p>',
 alt:'Three standing waves on a string with one, two and three half-waves',cap:'standing waves on a string'}],
introNext:'What if the electron in an atom is such a wave? A string has ends, an orbit around the nucleus does not. The wave on it has to join up with itself after one lap, so a <mark>whole number of wavelengths</mark> must fit around the circle. Find out what that does to the atom.',
introCv:{bulb:'light bulb',hydrogen:'hydrogen lamp',radiates:'the electron radiates',falls:'and falls into the nucleus',half:n=>n+(n===1?' half-wave':' half-waves')},
title:'Why does hydrogen glow in only some colours?',
foot1:'Standing waves and the lines of hydrogen · an interactive supplement for secondary school lessons. Released under the <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener license">Creative Commons Attribution-NonCommercial-ShareAlike 4.0 (CC BY-NC-SA 4.0)</a> licence.',
foot2:'Send comments to the author at matej.forman at gmail.com. The wavelengths can be checked in the NIST Atomic Spectra Database.',
bWave:'Wave on an orbit',bJump:'Jumps and lines',lR:'Orbit radius',bRec:'Record level',lFrom:'Jump from n =',lTo:'to n =',bGo:'Jump',bPause:'Pause',bPlay:'Play',bReset:'Start again',
metaWave:'hydrogen atom: 1 proton + 1 electron',metaJump:'one jump down = one photon',
hintWave:'faint lines: 12 laps of the wave · bold: what is left of their sum · click to pause',
hintJump:'click the picture to pause',
capWave:'<p class="s-caption">An electron orbiting a proton has a <b>wavelength</b> set by its speed, which in turn is set by the radius of the orbit. If the wave does <b>not join up with itself</b> after one lap, the following laps gradually cancel it.</p><p class="s-caption">It survives only where a <b>whole number of waves</b> fits around the circle. The wave then stands still, as on a string.</p>',
capJump:'<p class="s-caption">The electron jumps from a higher level to a lower one and a single photon carries away the <b>energy difference</b>. The bigger the jump, the shorter the wavelength.</p><p class="s-caption">The upper strip is what we see in the spectrum of a hydrogen lamp. Find the jumps that make these lines.</p>',
leg:[['#2c5fd6','electron wave',1],['#e5483b','nucleus (proton)',1],['#ffe36e','level you are on',0]],
taskTitle:'Your tasks',
tasks:['Move <b>Orbit radius</b> until the wave closes with <b>one</b> wave around the circle, then press <b>Record level</b>.','Record all six levels <b>n = 1 to 6</b>. Notice how the radii grow.','Switch to <b>Jumps and lines</b> and make all four lines of the hydrogen lamp.','Find out what these four jumps have in common.','Explain why the electron does not fall into the nucleus.'],
q1:{q:'What do all four visible lines have in common?',ok:1,a:['they start on the same level','they end on level n = 2','they have the same energy difference'],
 fb:['They start on four different levels: 3, 4, 5 and 6. Try another answer.','Correct. Jumps to n = 1 give ultraviolet light, jumps to n = 3 infrared. Try them.','With the same energy difference they would have the same colour. Try another answer.']},
q2:{q:'Why does an electron on level n = 1 not fall even lower, into the nucleus?',ok:2,a:['the nucleus repels it','it orbits so fast that nothing can slow it','no smaller orbit can hold a whole wave'],
 fb:['The proton is positive and the electron negative, so they attract. Try another answer.','In classical physics an orbiting charge would radiate, lose energy and fall. Try another answer.','Correct. Not even one whole wave fits on a smaller orbit, so n = 1 is the lowest possible state.']},
taskDone:'✓ Done. Hydrogen decoded',
story:'<p><mark>The energy of the electron in an atom can take only certain values.</mark> That is why hydrogen emits only certain colours.</p><p>In 1885 the Swiss teacher Johann Balmer guessed a formula from the four visible lines without knowing why it worked. Bohr derived it from allowed orbits in 1913, and de Broglie added the wave in 1924.</p><p>A wave on a circle is only the first step, though. In 1926 Schrödinger showed that the electron has no orbit at all: its standing wave fills the space around the nucleus (orbitals). The energy levels of hydrogen come out the same.</p>',
fmWave:o=>`<div class="fm-row"><span class="it">n</span><span class="c-blue"><i>λ</i></span><span>= 2π<i>r</i></span></div>
<div class="fm-row sub"><span><i>r</i> = ${o.r0} · <i>a</i>₀ = ${o.r} nm</span></div>
<div class="fm-row sub"><span>waves around the circle: √(<i>r</i>/<i>a</i>₀) =</span><b class="res" style="font-weight:400">${o.x}</b></div>
<p class="fm-text">${o.n?`<b>The wave closes, n = ${o.n}.</b> Energy E = −13.6 eV / ${o.n}² = <b>${o.E} eV</b>.`:'The number of waves is not whole: the electron cannot be on this orbit.'}</p>
<dl class="fm-legend"><dt>λ</dt><dd>wavelength of the electron, λ = h/(mv)</dd><dt>r</dt><dd>radius of the orbit</dd><dt>a<sub>0</sub></dt><dd>Bohr radius, 0.0529 nm</dd><dt>n</dt><dd>a whole number: 1, 2, 3 …</dd></dl>
<p class="fm-note">Model: Bohr's circular orbit with a de Broglie wave. The speed follows from the balance of electric and centrifugal force. Neither radii nor levels are drawn to scale.</p>`,
fmJump:o=>`<div class="fm-row"><span class="it">λ</span><span>=</span><span class="frac"><span class="num"><i>h c</i></span><span class="den"><i>E</i><sub>from</sub> − <i>E</i><sub>to</sub></span></span></div>
${o?`<div class="fm-row sub"><span>${o.a} → ${o.b}:</span><span class="frac"><span class="num">1240 eV·nm</span><span class="den">(${o.Ea}) − (${o.Eb}) eV</span></span><span>=</span><b class="res" style="font-weight:400">${o.l} nm</b></div>
<p class="fm-text">The photon carries away <b>${o.dE} eV</b>.</p>`:'<p class="fm-text">Choose where the electron jumps from and to, then press Jump.</p>'}
<dl class="fm-legend"><dt>λ</dt><dd>wavelength of the photon</dd><dt>E</dt><dd>energy of the upper and lower level, E = −13.6 eV / n²</dd><dt>h c</dt><dd>Planck constant times speed of light, 1240 eV·nm</dd></dl>
<p class="fm-note">Wavelengths are for vacuum; in air they are about 0.1 to 0.2 nm shorter. Fine structure is neglected.</p>`,
cv:{waves:v=>`waves around: ${v}`,fits:'it joins up: a standing wave',cancels:'no join: the laps cancel',energy:'energy (eV)',needLevels:'record some levels first',lamp:'lamp',yours:'your jumps',uv:'ultraviolet',ir:'IR'}
};
