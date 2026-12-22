/* The Vienna dispute – English texts. Edit only the texts; keys and their order match texty-cs.js. */
const TX={
LOCALE:'en-US',
back:'← Teaching simulations',
h1:'The Vienna dispute: who sees the flashes?',
lead:'1927. Cambridge and Vienna both count flashes on a screen by eye, yet they get different numbers. Try for yourself how even an honest observer’s result bends towards what he expects.',
title:'Counting flashes by eye',
foot1:'The Vienna dispute · an interactive teaching supplement. Published under the <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener license">Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0)</a> licence.',
foot2:'Suggestions and comments are welcome: write to the author at matej.forman at gmail.com. The story follows B. Cathcart, The Fly in the Cathedral (2004).',
bSolo:'Try it yourself',bGroup:'Group of observers',lCond:'You are told',oBlind:'nothing (blind)',oTold:'expect about 20 flashes',
bGo:'Start experiment (20 s)',lN:'Observers',lB:'Strength of expectation',bAgain:'New experiment',bReset:'Clear results',
hintSolo:'click the picture or press the space bar at every flash',
metaSolo:'one experiment takes 20 s',
metaGroup:n=>n+' observers · same flashes for everyone',
capSolo:'<p class="s-caption">In the dark field you will see <b>bright flashes</b> (true disintegrations) and between them <b>faint glimmers</b> that arise in other ways: tired eyes, impurities in the screen, stray light. The border between them is not sharp.</p><p class="s-caption">Run the experiment twice: once blind, once with an expectation. The number of true flashes is the same each time, only their timing changes. What do you count?</p>',
capGroup:'<p class="s-caption">Each dot is one observer, and all of them see <b>the same flashes</b>. They differ only in how bright a flash must be to be counted (their <b>threshold</b>). Whoever expects a lot lowers the threshold without noticing and starts counting faint glimmers too.</p><p class="s-caption">Green is the true number of real flashes. The automatic counter has a fixed threshold and does not care about expectations.</p>',
legSolo:[['#d9ffb0','bright flash (true disintegration)',1],['#8a9a7a','faint glimmer (noise)',1]],
legGroup:[['#e5483b','with expectation (Vienna)',1],['#2c5fd6','blind (Cambridge)',1],['#7d8493','automatic counter',0]],
taskTitle:'What to do',
tasks:['Start an experiment <b>blind</b> (you are told nothing) and count the flashes.','Start an experiment <b>with an expectation</b> (“expect about 20”) and count again.','Switch to <b>Group of observers</b> and compare the red and blue dots.','Move the <b>Strength of expectation</b> to zero. What happens to the difference?','Choose below how such disputes can be avoided.'],
quiz:['observers must not know the expected result','give the observers a bigger microscope','count for longer than an hour'],
quizFb:['Correct. That is exactly what Chadwick did.','A microscope does not change how bright the flashes are, and it did not settle the dispute: Chadwick tried it in Cambridge and nothing changed. Try another option.','Longer counting tires the eyes and only moves the threshold. Try another option.'],
taskDone:'✓ Done. This is how the dispute ended',
story:'<p>Cambridge (Rutherford and Chadwick) found disintegration only in a few light elements. The Vienna group (Pettersson and Kirsch) reported success with almost all of them and even advised Cambridge to try a better microscope. Chadwick first tested his own observers, about 30 students, and the results held up. Then he travelled to Vienna and found that the flashes were counted by three women who <mark>knew in advance what result was expected</mark>. When he withheld that information, the Vienna numbers changed and agreed with the Cambridge ones.</p><p>Nobody cheated. Expectation shifts what we are still willing to call a signal. That is why <b>blind experiments</b> and above all <b>automatic counters</b>, whose threshold does not move, are used today. The Vienna dispute was one of the reasons the Cavendish started developing electrical counting of particles.</p>',
fm:o=>`<div class="fm-row"><span class="it">N</span><span>≈</span><span class="c-green"><i>N</i><sub>t</sub></span><span>·</span><span><i>P</i><sub>t</sub>(θ)</span><span>+</span><span class="c-red"><i>N</i><sub>n</sub></span><span>·</span><span><i>P</i><sub>n</sub>(θ)</span></div>
<div class="fm-row sub"><span>blind, θ = ${o.tb}:</span><span>${o.NT}·${o.pb} + ${o.NN}·${o.sb} =</span><b class="res" style="font-weight:400">${o.eb}</b></div>
<div class="fm-row sub"><span>expecting, θ = ${o.tt}:</span><span>${o.NT}·${o.pt} + ${o.NN}·${o.st} =</span><b class="res" style="font-weight:400">${o.et}</b></div>
<p class="fm-text">Expectation lowers the threshold θ by <i>β</i>·0.25 (now <i>β</i> = ${o.beta}). Faint glimmers that a blind observer rejects then start to be counted.</p>
<dl class="fm-legend"><dt>N</dt><dd>expected number of counted flashes</dd><dt>N<sub>t</sub></dt><dd>true flashes (${o.NT})</dd><dt>N<sub>n</sub></dt><dd>faint glimmers (${o.NN})</dd><dt>θ</dt><dd>threshold: the faintest brightness the observer still counts</dd><dt>P</dt><dd>fraction of flashes brighter than θ</dd></dl>
<p class="fm-note">Model: the brightness of true flashes varies around 0.55, that of noise around 0.28 (scale 0 to 1). Observers differ in threshold by about 0.05. The numbers are illustrative, not historical measurements.</p>`,
cv:{eye:'microscope field of view',start:'press “Start experiment”',
 told:n=>`Pettersson told you:\n“Expect about ${n} flashes.”`,blindMsg:'Nobody told you anything.\nCount what you see.',
 count:n=>'counted: '+n,
 truth:(nt,noise,real,none)=>`In reality: ${nt} true flashes.\nOf yours: true ${real}, noise ${noise}, nothing there ${none}.`,
 tableHead:'Your experiments:',condT:'expecting',condB:'blind',row:(c,r,n,z)=>`counted ${c} (true ${r}, noise ${n}, nothing ${z})`,noTrials:'no experiment yet',
 yAxis:'counted flashes',trueLine:n=>'true number = '+n,expLine:n=>'expectation = '+n,
 colT:'with expectation\n(Vienna)',colB:'blind\n(Cambridge)',colA:'automatic\ncounter',mean:s=>'mean '+s,autoV:n=>String(n)}
};
