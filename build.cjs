const fs=require('node:fs');
const path=require('node:path');
const {pageTemplate,shareMathGlyphs}=require('./layout.cjs');
const {mathjax}=require('mathjax-full/js/mathjax.js');
const {TeX}=require('mathjax-full/js/input/tex.js');
const {SVG}=require('mathjax-full/js/output/svg.js');
const {liteAdaptor}=require('mathjax-full/js/adaptors/liteAdaptor.js');
const {RegisterHTMLHandler}=require('mathjax-full/js/handlers/html.js');
const {AllPackages}=require('mathjax-full/js/input/tex/AllPackages.js');
const adaptor=liteAdaptor();RegisterHTMLHandler(adaptor);
const doc=mathjax.document('',{InputJax:new TeX({packages:AllPackages}),OutputJax:new SVG({fontCache:'none'})});
const read=p=>fs.readFileSync(path.join(__dirname,p),'utf8');
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let errors=[],count=0;
function math(tex,display=false){
count++;
const node=doc.convert(tex,{display});
if(display&&/\\int\b/.test(tex)){
adaptor.setAttribute(adaptor.firstChild(node),'aria-label',tex.replace(/\\int\\limits(?=_)/g,'\\int'));
}
const html=adaptor.outerHTML(node);
if(/data-mjx-error|data-mml-node="merror"/.test(html))errors.push(tex);
return html;
}
function taylorDerivatives(){
const f=n=>n===0?"<i>f</i>":n<4?"<i>f</i>"+ "′".repeat(n):"<i>f</i><sup>(4)</sup>";
const rows=Array.from({length:5},(_,n)=>`<tr><td><span class="visual-math">${f(n)}(<i>x</i>) = <i>e</i><sup><i>x</i></sup></span></td><td><span class="visual-math">${f(n)}(<span class="pair-5">0</span>) = <i>e</i><sup class="pair-5">0</sup></span></td><td><strong class="pattern-group keep">1</strong></td></tr>`).join("");
return `<div class="study-visual taylor-derivatives"><div class="visual-heading">Warum steht im Zähler immer 1?</div><p class="visual-subtitle">Schritt 1: Ableitungen berechnen. Schritt 2: x = 0 einsetzen. Bei eˣ bleibt die Ableitung stets eˣ, und e⁰ = 1.</p><div class="visual-scroll"><table class="pattern-table" aria-label="Ableitungen von e hoch x und ihre Werte an der Stelle null"><thead><tr><th scope="col">Ableitung</th><th scope="col">0 einsetzen</th><th scope="col">Ergebnis</th></tr></thead><tbody>${rows}</tbody></table></div><div class="visual-legend"><span class="visual-key"><span class="key-dot pair-5"></span>Entwicklungsstelle 0</span><span class="visual-key"><span class="key-dot keep"></span>Wert für den Zähler</span></div></div>`;
}
function integralExplorer(){
 const frac=(a,b)=>`<span class="stack-fraction"><span>${a}</span><span>${b}</span></span>`;
 const power=(x,n)=>`${x}<sup>${n}</sup>`;
 const integral=(integrand)=>math(String.raw`\int\limits_{-1}^{1}${integrand}\,dt`,true);
 const result=n=>n%2?"0":n===0?"2":frac(2,n+1);
 const row=(content)=>`<div class="explorer-line">${content}</div>`;
 const panels=Array.from({length:8},(_,n)=>{
   const k=n+1, odd=n%2===1, boundSign=odd?"":"−";
   return `<div class="explorer-panel" data-exponent-panel="${n}"${n===0?"":" hidden"}><div class="explorer-step-label">1. Potenz integrieren</div>${row(`${integral(`t^{${n}}`)}`)}${row(`<span>=</span><span class="eval-bracket">[${frac(power("<i>t</i>",`${n}+1`),`${n}+1`)}]<span class="eval-bounds"><sup>1</sup><sub>−1</sub></span></span><span>=</span><span class="eval-bracket">[${frac(power("<i>t</i>",k),k)}]<span class="eval-bounds"><sup>1</sup><sub>−1</sub></span></span>`)}<div class="explorer-step-label">2. Obere Grenze einsetzen − untere Grenze einsetzen</div>${row(`<span>=</span>${frac(power('<span class="pair-5">1</span>',k),k)}<span>−</span>${frac(power('<span class="tail">(−1)</span>',k),k)}`)}${row(`<span>=</span>${frac(1,k)}<span>−</span><span>(</span>${frac(boundSign+"1",k)}<span>)</span><span>=</span><strong class="${odd?"tail":"keep"}">${result(n)}</strong>`)}<p class="explorer-explanation">${odd?"Ungerade Potenz: Die beiden Werte sind gleich und heben sich bei der Subtraktion auf.":"Gerade Potenz: Der untere Wert ist negativ. Beim Subtrahieren addieren sich die beiden Brüche."}</p></div>`;
 }).join("");
 const headers=Array.from({length:8},(_,n)=>`<th scope="col" data-table-exponent="${n}"${n===0?' class="selected-exponent"':""}>${n}</th>`).join("");
 const powers=Array.from({length:8},(_,n)=>`<td data-table-exponent="${n}"${n===0?' class="selected-exponent"':""}>${power("<i>t</i>",n)}</td>`).join("");
 const vals=Array.from({length:8},(_,n)=>`<td data-table-exponent="${n}"${n===0?' class="selected-exponent"':""}><span class="pattern-group ${n%2?"tail":"keep"}">${result(n)}</span></td>`).join("");
 return `<div class="study-visual integral-explorer" data-integral-explorer><div class="visual-heading">3. Ergebnisse in die Tabelle eintragen</div><p class="visual-subtitle">Wähle einen Exponenten. Du siehst, wie der jeweilige Tabellenwert Schritt für Schritt entsteht.</p><div class="exponent-picker" role="group" aria-label="Exponent n auswählen">${Array.from({length:8},(_,n)=>`<button type="button" data-exponent="${n}" aria-pressed="${n===0}">${n}</button>`).join("")}</div><div class="explorer-calculation" aria-live="polite">${panels}</div><div class="visual-scroll"><table class="pattern-table explorer-table"><thead><tr><th scope="col">n</th>${headers}</tr></thead><tbody><tr><th scope="row">Potenz</th>${powers}</tr><tr><th scope="row">Integral</th>${vals}</tr></tbody></table></div><div class="visual-legend"><span class="visual-key"><span class="key-dot pair-5"></span>Obere Grenze 1</span><span class="visual-key"><span class="key-dot tail"></span>Untere Grenze −1 / ungerade Potenz</span><span class="visual-key"><span class="key-dot keep"></span>Gerade Potenz</span></div><div class="explorer-example"><b>So benutze ich die Tabelle später:</b>${row(`${integral("24t^2")}<span>=</span><span>24 ·</span><span class="keep">${frac(2,3)}</span><span>=</span><strong class="keep">16</strong>`)}</div></div>`;
}
function exponentMaximum(){return `<div class="study-visual"><div class="visual-heading">Warum geht die Integraltabelle bis 7?</div><div class="visual-scroll"><table class="pattern-table" aria-label="Höchste Potenz der Fehlerfunktion mal höchste benötigte Potenz"><thead><tr><th>Höchste Potenz in R(t)</th><th>Größter Multiplikator</th><th>Maximaler Exponent</th></tr></thead><tbody><tr><td><span class="pattern-group pair-5"><i>t</i><sup>4</sup></span></td><td><span class="pattern-group pair-6"><i>t</i><sup>3</sup></span></td><td><span class="pattern-group keep"><i>t</i><sup>7</sup></span></td></tr></tbody></table></div><div class="explorer-line"><span class="pair-5"><i>t</i><sup>4</sup></span><span>·</span><span class="pair-6"><i>t</i><sup>3</sup></span><span>=</span><span><i>t</i><sup><span class="pair-5">4</span> + <span class="pair-6">3</span></sup></span><span>=</span><strong class="keep"><i>t</i><sup>7</sup></strong></div><div class="visual-conclusion"><strong>Integraltabelle:</strong><span>n = 0, 1, 2, 3, 4, 5, 6, 7</span></div></div>`}
function leastSquaresVisual(name){
if(name==='least-squares-max-exponent')return exponentMaximum();
const math=(s)=>`<span class="visual-math">${s}</span>`;
const pow=n=>n===0?"":n===1?"<i>t</i>":`<i>t</i><sup>${n}</sup>`;
const frac=(den)=>`<span class="stack-fraction"><span>2</span><span>${den}</span></span>`;
if(name==="least-squares-shift"){
return `<div class="study-visual"><div class="visual-heading">Intervall verschieben</div><div class="visual-scroll"><table class="pattern-table"><thead><tr><th>Original x</th><th class="pair-6">−2</th><th class="keep">Neue Variable t</th></tr></thead><tbody>${[1,2,3].map(v=>`<tr><td><span class="pattern-group pair-5">${v}</span></td><td class="pair-6">${v} − 2</td><td><span class="pattern-group keep">${v-2}</span></td></tr>`).join("")}</tbody></table></div><p class="visual-subtitle">x ∈ [1,3] → t ∈ [−1,1]</p></div>`;
}
if(name==="least-squares-integrals")return integralExplorer();
const j=Number(name.slice("least-squares-".length));if(!Number.isInteger(j)||j<0||j>3)throw Error("Unknown least squares visual");
const terms=[["",4],["8",3],["24",2],["32",1],["17",0],["A",0],["B",1],["C",2],["D",3]];
const chips=terms.map(([co,n],i)=>{const exponent=n+j;const odd=exponent%2===1;return `<span class="pattern-group ${odd?"tail cancelled":"keep"}">${i===0?"":i>=5?"− ":"+ "}${co}${pow(exponent)}</span>`}).join("");
return `<div class="study-visual"><div class="visual-heading">R(t) mit ${j===0?"1":"t"+(j===1?"":j===2?"²":"³")} multiplizieren</div><p class="visual-subtitle">Erst die Exponenten addieren, dann die ungeraden Potenzen streichen. Die durchgestrichenen Terme sind nicht als Funktionen null; ihre Integrale über [−1,1] sind null.</p><div class="least-squares-terms">${chips}</div><div class="visual-legend"><span class="visual-key"><span class="key-dot keep"></span>Gerade Potenzen → integrieren</span><span class="visual-key"><span class="key-dot tail"></span>Ungerade Potenzen → Integral = 0</span></div></div>`;
}
function fourierVisual(name){
 const table=`<div class="visual-scroll"><table class="pattern-table"><thead><tr><th>Intervall</th><th>f(x,c)</th>${name==="fourier-square"?'<th>f(x,c)²</th>':""}</tr></thead><tbody>${[["−π ≤ x ≤ −c","0","0"],["−c &lt; x ≤ 0","−1/c","1/c²"],["0 &lt; x ≤ c","1/c","1/c²"],["c &lt; x ≤ π","0","0"]].map((r,i)=>`<tr><td>${r[0]}</td><td class="${i===1?'tail':i===2?'pair-5':''}">${r[1]}</td>${name==="fourier-square"?`<td class="${i===1||i===2?'keep':''}">${r[2]}</td>`:""}</tr>`).join("")}</tbody></table></div>`;
 const graph=(squared=false)=>`<svg viewBox="0 0 340 145" style="width:100%;height:auto;display:block" role="img" aria-label="${squared?'Quadrierte Funktion':'Abschnittsweise definierte Funktion'}"><path d="M15 76 H325 M170 8 V132" stroke="currentColor" opacity=".35" fill="none"/><rect x="105" y="${squared?24:76}" width="65" height="52" fill="#dc2626" opacity=".12"/><rect x="170" y="24" width="65" height="52" fill="#2563eb" opacity=".12"/><path d="M15 76 H105 M235 76 H325" stroke="currentColor" stroke-width="2" fill="none"/><path d="M105 ${squared?24:128} H170" stroke="#dc2626" stroke-width="3"/><path d="M170 24 H235" stroke="#2563eb" stroke-width="3"/><g fill="currentColor" font-size="12" text-anchor="middle"><text x="15" y="143">−π</text><text x="105" y="143">−c</text><text x="170" y="143">0</text><text x="235" y="143">c</text><text x="325" y="143">π</text></g><text x="137" y="${squared?42:116}" fill="#dc2626" text-anchor="middle" font-size="13">${squared?'1/c²':'−1/c'}</text><text x="202" y="42" fill="#2563eb" text-anchor="middle" font-size="13">${squared?'1/c²':'+1/c'}</text></svg>`;
 if(name==="fourier-original"||name==="fourier-split")return `<div class="study-visual"><div class="visual-heading">${name==="fourier-original"?'Originalfunktion – vier Intervalle':'Vier Intervalle, nur zwei tragen bei'}</div>${graph()}${table}<p class="visual-subtitle">c bestimmt die Breite und Höhe der beiden mittleren Abschnitte. ${name==="fourier-split"?'Die beiden äußeren Integrale sind null.':''}</p></div>`;
 if(name==="fourier-square")return `<div class="study-visual"><div class="visual-heading">f(x,c) → f(x,c)²</div>${graph()}<p style="text-align:center">↓ Quadrieren</p>${graph(true)}${table}</div>`;
 if(name==="fourier-taylor")return `<div class="study-visual"><div class="visual-heading">Warum höhere Taylor-Terme weglassen?</div><label>z = <output id="fourier-z-value">0.10</output> <input id="fourier-z" type="range" min="0" max="1" step=".01" value=".1" style="width:100%"></label><div class="visual-scroll"><table class="pattern-table"><thead><tr><th>Term</th><th>Betrag</th></tr></thead><tbody>${[[0,1],[2,2],[4,24],[6,720]].map(([p,d])=>`<tr><td>${p===0?'1':`z<sup>${p}</sup>/${d}`}</td><td id="fourier-t-${p}">${(.1**p/d).toFixed(10)}</td></tr>`).join("")}</tbody></table></div><p>cos(z) = <output id="fourier-exact">0.99500417</output> · Näherung = <output id="fourier-approx">0.99500000</output></p><script>(()=>{const z=document.getElementById('fourier-z');z.addEventListener('input',()=>{let x=Number(z.value);document.getElementById('fourier-z-value').textContent=x.toFixed(2);for(const [p,d] of [[0,1],[2,2],[4,24],[6,720]])document.getElementById('fourier-t-'+p).textContent=(x**p/d).toFixed(10);document.getElementById('fourier-exact').textContent=Math.cos(x).toFixed(8);document.getElementById('fourier-approx').textContent=(1-x*x/2).toFixed(8);});})();</script></div>`;
 if(name==="fourier-explorer")return `<div class="study-visual"><div class="visual-heading">Fourier-Reihe interaktiv</div><p class="visual-subtitle">Gestrichelt: Originalfunktion. Durchgezogen: Fourier-Teilsumme. Mehr Harmonische ergeben eine bessere Annäherung außerhalb der Sprungstellen.</p><svg viewBox="0 0 340 220" style="width:100%;height:auto" role="img" aria-label="Originalfunktion und Fourier-Teilsumme"><path d="M20 110 H320 M170 10 V205" stroke="currentColor" opacity=".35" fill="none"/><path id="fourier-target" stroke="currentColor" stroke-dasharray="4 4" stroke-width="2" fill="none"/><path id="fourier-curve" stroke="#5288e3" stroke-width="2.2" fill="none"/><g font-size="11" fill="currentColor" text-anchor="middle"><text x="20" y="217">−π</text><text x="170" y="217">0</text><text x="320" y="217">π</text></g></svg><label>Anzahl der Terme N = <output id="fourier-n-out">3</output><input id="fourier-n" type="range" min="1" max="60" value="3" style="width:100%"></label><label>Parameter c = <output id="fourier-c-out">1.30</output><input id="fourier-c" type="range" min=".3" max="3.1" step=".1" value="1.3" style="width:100%"></label><p class="visual-subtitle">Die vertikale Skala passt sich an 1/c an.</p><script>(()=>{const $=id=>document.getElementById(id),n=$('fourier-n'),c=$('fourier-c');function draw(){const N=+n.value,C=+c.value,dx=C*150/Math.PI;$('fourier-n-out').textContent=N;$('fourier-c-out').textContent=C.toFixed(2);$('fourier-target').setAttribute('d','M20 110 H'+(170-dx)+' V175 H170 V45 H'+(170+dx)+' V110 H320');let p='';for(let i=0;i<=800;i++){let x=-Math.PI+2*Math.PI*i/800,y=0;for(let k=1;k<=N;k++)y+=2*(1-Math.cos(k*C))/(Math.PI*C*k)*Math.sin(k*x);p+=(i?' L':'M')+(20+300*i/800)+' '+(110-65*C*y);}$('fourier-curve').setAttribute('d',p);}n.addEventListener('input',draw);c.addEventListener('input',draw);draw();})();</script></div>`;
 throw Error("Unknown Fourier visual");
}
function diceCdfVisual(){
const cumulative=[6,16,24,30,34,36];
const x=k=>51+51*k;
const y=n=>165-(n/36)*139;
let path='M22 165';
const points=cumulative.map((n,k)=>{
const before=k===0?0:cumulative[k-1];
path+=' H'+x(k)+' M'+x(k)+' '+y(n);
return '<circle cx="'+x(k)+'" cy="'+y(before)+'" r="4" fill="var(--paper)" stroke="var(--study-blue)" stroke-width="2"/><circle cx="'+x(k)+'" cy="'+y(n)+'" r="4" fill="var(--study-blue)"/>';
}).join('');
path+=' H365';
const labels=cumulative.map((_,k)=>'<text x="'+x(k)+'" y="184">'+k+'</text>').join('');
return '<figure class="study-visual cdf-visual"><svg viewBox="0 0 390 193" role="img" aria-label="Treppenfunktion mit Sprüngen an den Stellen 0 bis 5. Höhe nach dem letzten Sprung: 1."><path d="M35 20 V165 H370 M35 26 H365 M35 95.5 H365" fill="none" stroke="var(--muted)" stroke-opacity=".42"/><g fill="var(--muted)" font-size="14" text-anchor="middle">'+labels+'<text x="16" y="31">1</text><text x="16" y="101">½</text><text x="16" y="169">0</text><text x="377" y="174">x</text><text x="36" y="14">F(x)</text></g><path d="'+path+'" stroke="var(--study-blue)" stroke-width="2.5" fill="none"/>'+points+'</svg><figcaption>Der ausgefüllte Punkt gehört zum Funktionswert an der Sprungstelle.</figcaption></figure>';
}
function fourierTeachingVisual(name){
const wrap=(title,body,caption="")=>`<div class="study-visual"><div class="visual-heading">${title}</div>${body}${caption?`<p class="visual-subtitle">${caption}</p>`:""}</div>`;
const tab=(heads,rows)=>`<div class="visual-scroll"><table class="pattern-table"><thead><tr>${heads.map(s=>`<th scope="col">${s}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(s=>`<td>${s}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const chip=(s,cl="pair-5")=>`<span class="pattern-group ${cl}">${s}</span>`;
const frac=(a,b)=>`<span class="stack-fraction"><span>${a}</span><span>${b}</span></span>`;
const line=s=>`<div class="explorer-line">${s}</div>`;
const plot=(fn,cl,scale=1)=>`<svg viewBox="0 0 300 88" style="display:block;width:100%;height:auto" role="img" aria-label="Wellenform"><path d="M10 44 H290 M150 4 V84" fill="none" stroke="currentColor" opacity=".25"/><path d="${Array.from({length:281},(_,i)=>`${i?"L":"M"}${10+i} ${44-32*fn((i/280*2-1)*Math.PI)/scale}`).join(" ")}" fill="none" stroke="${cl}" stroke-width="2.2"/></svg>`;
if(name==="fourier-roadmap")return wrap("Vier Fragen – ein Rechenweg",tab(["Teil","Ziel","Methode"],[["1","Fourier-Reihe","Symmetrie → bₙ"],["2","Kleine c","Taylor"],["3","Summe der Quadrate","Parseval"],["4","c → 0","L'Hospital"]]));
if(name==="fourier-waves")return wrap("Wie entsteht aus Wellen eine neue Funktion?",[1,3,5].map((n,i)=>`<div style="display:grid;grid-template-columns:minmax(65px,100px) 1fr;align-items:center;gap:8px"><span>${n===1?"sin(x)":`sin(${n}x)/${n}`}</span>${plot(x=>Math.sin(n*x)/n,["#5288e3","#a777cf","#c18b3b"][i])}</div>`).join("")+`<div style="text-align:center;font-weight:650">↓ Addieren (und mit 4/π multiplizieren)</div>`+plot(x=>4/Math.PI*(Math.sin(x)+Math.sin(3*x)/3+Math.sin(5*x)/5),"#429b7b",1.3),"Beispiel Rechtecksignal: Die Summe nähert sich mit immer mehr ungeraden Harmonischen einer Rechteckfunktion an.");
if(name==="fourier-parity")return wrap("Gerade oder ungerade?",plot(x=>Math.cos(x),"#5288e3")+`<p class="pair-5">Gerade: cos(−x) = cos(x) → bₙ = 0</p>`+plot(x=>Math.sin(x),"#429b7b")+`<p class="keep">Ungerade: sin(−x) = −sin(x) → a₀ = aₙ = 0</p>`+tab(["Beispiel bei c = 1","Wert"],[["f(−0,5)",chip("−1","tail")],["f(0,5)",chip("+1","pair-5")]]),"Unsere Klausurfunktion ist ungerade (bis auf einzelne Randpunkte).");
if(name==="fourier-symmetry-product")return wrap("Warum sind beide Integrale gleich?",tab(["Bei n = 1, c = 1","f(x,c)","sin(x)","Produkt"],[["x = −0,5",chip("−1","tail"),chip("−sin(0,5)","tail"),chip("+sin(0,5)","keep")],["x = +0,5",chip("+1"),chip("+sin(0,5)"),chip("+sin(0,5)","keep")]])+line(`${chip("I₂","tail")} + ${chip("I₃")} = ${chip("2 · I₃","keep")}`),"Für jedes x ist das Produkt auf beiden Seiten gleich, weil beide Faktoren ungerade sind. Daher gilt das auch für ihre Integrale.");
if(name==="fourier-bounds")return wrap("Obere Grenze minus untere Grenze",tab(["Einsetzen in −cos(nx)/n","Ergebnis"],[[chip("x = c"),"−cos(nc)/n"],[chip("x = 0","tail"),"−1/n"]])+line(`${chip("−cos(nc)/n")} − (${chip("−1/n","tail")}) = ${chip("(1 − cos(nc))/n","keep")}`));
if(name==="fourier-substitution")return wrap("z ist nur ein Platzhalter",line(`cos(${chip("z")}) ≈ 1 − ${frac(chip("z²"),"2")}`)+`<p style="text-align:center">↓ Überall z durch nc ersetzen</p>`+line(`cos(${chip("nc","keep")}) ≈ 1 − ${frac(chip("(nc)²","keep"),"2")}`)+tab(["Argument","Taylor-Näherung"],[["x","1 − x²/2"],["3x","1 − (3x)²/2"],["nc","1 − (nc)²/2"]]));
if(name==="fourier-cancel")return wrap("Gleiche Faktoren kürzen",line(frac(`<i>n</i> · ${chip("<i>n</i>","pair-6 cancelled")} · <i>c</i> · ${chip("<i>c</i>","tail cancelled")}`,`π · ${chip("<i>c</i>","tail cancelled")} · ${chip("<i>n</i>","pair-6 cancelled")}`)+" = "+frac(chip("nc","keep"),"π")),"Je ein n und ein c kürzen sich. Übrig bleiben nc im Zähler und π im Nenner.");
if(name==="fourier-parseval-purpose")return wrap("Zwei Wege, dieselbe normierte Energie",`<div style="text-align:center"><strong>Originalfunktion</strong><p>1/π · Integral von f²</p><div style="font-size:1.6em">↕</div><strong>Fourier-Koeffizienten</strong><p>a₀²/2 + a₁² + b₁² + a₂² + b₂² + …</p></div>`,"Statt unendlich viele Quadrate auszurechnen, berechnen wir das Integral. Das ist bei unserer abschnittsweise konstanten Funktion viel einfacher.");
if(name==="fourier-zero-intervals")return wrap("Welche Integralstücke bleiben?",line(`${chip("J₁ = 0","tail cancelled")} + ${chip("J₂","pair-5")} + ${chip("J₃","pair-5")} + ${chip("J₄ = 0","tail cancelled")} → ${chip("J₂ + J₃","keep")}`),"Die äußeren beiden Integrale sind null, weil die Funktion in diesen Intervallen null ist.");
if(name==="fourier-hospital")return wrap("L'Hospital: getrennt ableiten",tab(["Teil","Vorher","Nachher"],[["Zähler",chip("1 − cos(nc)"),chip("n sin(nc)","keep")],["Nenner",chip("c","tail"),chip("1","keep")]]),"Die innere Ableitung von nc nach c ist n. n bleibt konstant.");
throw Error("Unknown teaching visual "+name);
}
function dglVisual(name){
const wrap=(title,body,note="")=>`<div class="study-visual"><div class="visual-heading">${title}</div>${body}${note?`<p class="visual-subtitle">${note}</p>`:""}</div>`;
const chip=(s,cl="pair-5")=>`<span class="pattern-group ${cl}">${s}</span>`;
const line=s=>`<div class="explorer-line">${s}</div>`;
const tab=(heads,rows)=>`<div class="visual-scroll"><table class="pattern-table"><thead><tr>${heads.map(s=>`<th scope="col">${s}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(s=>`<td>${s}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const plot=(fn,cl,limit=3.14,scale=1)=>`<svg viewBox="0 0 300 105" style="width:100%;height:auto;display:block" role="img" aria-label="Funktionsgraph"><path d="M12 52 H288 M150 8 V98" stroke="currentColor" opacity=".3" fill="none"/><path d="${Array.from({length:277},(_,i)=>`${i?"L":"M"}${12+i} ${52-37*fn((i/276*2-1)*limit)/scale}`).join(" ")}" fill="none" stroke="${cl}" stroke-width="2.3"/></svg>`;
if(name==="dgl-task")return wrap("Drei Bedingungen für dieselbe Funktion",tab(["Bedingung","Bedeutung"],[["y″ + y = t","Zweite Ableitung + Funktion ergibt t"],["y(0) = 0","Startwert ist null"],["y′(0) = 0","Anfangssteigung ist null"]]));
if(name==="dgl-roadmap")return wrap("So lösen wir die Aufgabe",tab(["Schritt","Was erhalten wir?"],[["1. Homogene DGL","g(t)"],["2. Faltung","Integral für y(t)"],["3. Substitution","Zwei einfachere Integrale"],["4. Partielle Integration","I₁ und I₂"],["5. Probe","Endergebnis y(t)"]]));
if(name==="dgl-homogeneous")return wrap("Von der inhomogenen zur homogenen Gleichung",line(`y″ + y = ${chip("t")}`)+`<p style="text-align:center">↓ Rechte Seite auf null setzen und Hilfsfunktion g verwenden</p>`+line(`g″ + g = ${chip("0","keep")}`));
if(name==="dgl-polynomial")return wrap("Ableitungen werden zu Potenzen von λ",tab(["Term der DGL","Term des Polynoms"],[[chip("g″"),chip("λ²")],[chip("g′","pair-6"),chip("λ","pair-6")],[chip("g","tail"),chip("1","tail")]])+line(`${chip("g″")} + ${chip("g","tail")} = 0 → ${chip("λ²")} + ${chip("1","tail")} = 0`));
if(name==="dgl-roots")return wrap("Warum gibt es keine reelle Lösung?",`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px"><div><strong>λ² − 1</strong>${plot(x=>x*x-1,"#429b7b",1.7,2)}<p>Zwei reelle Nullstellen: −1, 1.</p></div><div><strong>λ² + 1</strong>${plot(x=>x*x+1,"#b9792e",1.7,4)}<p>Keine reellen Nullstellen: ±i.</p></div></div>`,"Ein Quadrat einer reellen Zahl kann nicht negativ werden.");
if(name==="dgl-cases")return wrap("Welche Lösungsformel gehört zu welchen Nullstellen?",tab(["Nullstellen","Allgemeine Lösung"],[["λ₁ ≠ λ₂, beide reell","Ae<sup>λ₁t</sup> + Be<sup>λ₂t</sup>"],["λ₁ = λ₂ = λ","(A + Bt)e<sup>λt</sup>"],[chip("α ± βi","keep"),"e<sup>αt</sup>(A cos(βt) + B sin(βt))"]]));
if(name==="dgl-complex")return wrap("Aus ±i die Parameter ablesen",line(`${chip("0","pair-5")} ± ${chip("1","pair-6")}i`)+tab(["Realteil α","Imaginärteil β"],[[chip("0"),chip("1","pair-6")]])+line(`e<sup>${chip("0")}t</sup>(A cos(${chip("1","pair-6")}t) + B sin(${chip("1","pair-6")}t))`)+line(chip("A cos(t) + B sin(t)","keep")));
if(name==="dgl-conditions")return wrap("y und g haben unterschiedliche Anfangsbedingungen",tab(["Originalfunktion y – gegeben","Hilfsfunktion g – Methodenregel"],[["y(0) = 0","g(0) = 0"],["y′(0) = 0",chip("g′(0) = 1","keep")]]),"Die 1 ist kein Wert aus der Aufgabenstellung: Sie sorgt dafür, dass beim zweimaligen Ableiten der Faltung genau f(t) entsteht.");
if(name==="dgl-functions")return wrap("Zwei Funktionen werden kombiniert",`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px"><div class="pair-5"><strong>f(t) = t</strong>${plot(x=>x,"#5288e3",2,2)}<p>Störfunktion, gegeben.</p></div><div class="pair-6"><strong>g(t) = sin(t)</strong>${plot(Math.sin,"#a777cf")}<p>Hilfsfunktion, berechnet.</p></div></div>`+line(`${chip("f(τ)")} · ${chip("g(t − τ)","pair-6")}`));
if(name==="dgl-tau")return wrap("t bleibt fest, τ läuft von 0 bis t",`<label for="dgl-tau-slider">Beispiel t = 4, τ = <output id="dgl-tau-value">1.0</output></label><input id="dgl-tau-slider" type="range" min="0" max="4" step=".1" value="1" style="width:100%"><svg viewBox="0 0 320 95" style="width:100%;height:auto" role="img" aria-label="Zeitachse mit Tau und zeitlichem Abstand"><path d="M20 50 H300" stroke="currentColor" stroke-width="2"/><path id="dgl-tau-distance" d="M90 50 H300" stroke="#a777cf" stroke-width="5"/><circle id="dgl-tau-dot" cx="90" cy="50" r="5" fill="#5288e3"/><g fill="currentColor" font-size="12"><text x="20" y="75">0</text><text x="300" y="75" text-anchor="end">t = 4</text><text id="dgl-tau-label" x="90" y="35" text-anchor="middle">τ</text></g></svg><p>Abstand t − τ = <output id="dgl-gap-value">3.0</output></p><script>(()=>{const s=document.getElementById('dgl-tau-slider');s.addEventListener('input',()=>{const v=+s.value,x=20+70*v;document.getElementById('dgl-tau-value').textContent=v.toFixed(1);document.getElementById('dgl-gap-value').textContent=(4-v).toFixed(1);document.getElementById('dgl-tau-dot').setAttribute('cx',x);document.getElementById('dgl-tau-label').setAttribute('x',x);document.getElementById('dgl-tau-distance').setAttribute('d','M'+x+' 50 H300');});})();</script>`,"Die Faltung summiert die Beiträge aller früheren Zeitpunkte τ bis zum Zeitpunkt t.");
if(name==="dgl-limits")return wrap("Neue Integrationsgrenzen aus u = t − τ",tab(["Alte Grenze τ","In die Substitution einsetzen","Neue Grenze u"],[[chip("0"),"t − 0",chip("t","keep")],[chip("t","pair-6"),"t − t",chip("0","keep")]]),"Die Grenzen kehren sich um. Das Minus aus dτ = −du gleicht das anschließend aus.");
if(name==="dgl-substitution")return wrap("Jeden Bestandteil ersetzen",tab(["Vorher","Nachher"],[[chip("τ"),chip("t − u")],[chip("t − τ","pair-6"),chip("u","pair-6")],[chip("dτ","tail"),chip("−du","tail")],["Grenzen 0 bis t","Grenzen t bis 0"]])+line(chip("∫ von 0 bis t: τ sin(t − τ) dτ"))+`<p style="text-align:center">↓ Substitution</p>`+line(chip("∫ von t bis 0: (t − u) sin(u)(−du)","keep")));
if(name==="dgl-parts")return wrap("Partielle Integration",tab(["Wählen","Operation","Ergebnis"],[[chip("u(x) = x"),"Ableiten",chip("u′(x) = 1")],[chip("v(x) = sin(x)","pair-6"),"Integrieren",chip("∫ v dx = −cos(x)","pair-6")]])+line(`∫ u v dx = ${chip("u")} · ${chip("∫ v dx","pair-6")} − ∫ (${chip("u′")} · ${chip("∫ v dx","pair-6")}) dx`));
if(name==="dgl-cancel")return wrap("Gleiche Terme mit entgegengesetztem Vorzeichen",line(`t ${chip("− t cos(t)","pair-6 cancelled")} ${chip("+ t cos(t)","pair-6 cancelled")} − sin(t)`)+line(chip("t − sin(t)","keep")));
if(name==="dgl-check")return wrap("Alle drei Bedingungen geprüft",tab(["Bedingung","Erfüllt?"],[["y″ + y = t",chip("Ja","keep")],["y(0) = 0",chip("Ja","keep")],["y′(0) = 0",chip("Ja","keep")]]));
throw Error("Unknown DGL visual "+name);
}
function studyVisual(name){
if(name.startsWith('dgl-'))return dglVisual(name);
if(['fourier-roadmap','fourier-waves','fourier-parity','fourier-symmetry-product','fourier-bounds','fourier-substitution','fourier-cancel','fourier-parseval-purpose','fourier-zero-intervals','fourier-hospital'].includes(name))return fourierTeachingVisual(name);
if(name.startsWith('fourier-'))return fourierVisual(name);
if(name.startsWith('least-squares-'))return leastSquaresVisual(name);
if(name==='taylor-derivatives')return taylorDerivatives();
if(name==='dice-cdf')return diceCdfVisual();
const frac=(d,sign="",cls="")=>`<span class="fraction-term ${cls}"><span class="term-sign">${sign}</span><span class="stack-fraction"><span>1</span><span>${d}</span></span></span>`;
const key=(cls,label)=>`<span class="visual-key"><span class="key-dot ${cls}"></span>${label}</span>`;
if(name==="telescope"){
let rows="";
for(let k=0;k<=4;k++){
let cells="";
for(let d=3;d<=9;d++){
const positive=d===k+3,negative=d===k+5;
const cls=d<=4?"keep":d>=8?"tail":"pair-"+d;
cells+=`<td>${positive||negative?frac(d,positive?"+":"−",cls+(d>=5&&d<=7?" cancelled":"")):""}</td>`;
}
rows+=`<tr><th scope="row"><i>k</i> = ${k}</th>${cells}</tr>`;
}
return `<div class="study-visual telescope-visual"><div class="visual-heading">Welche Brüche heben sich auf?</div><p class="visual-subtitle">Gleiche Farbe und gleicher Nenner, entgegengesetzte Vorzeichen: Die durchgestrichenen Paare ergeben null.</p><div class="visual-scroll"><table class="telescope-table" aria-label="Teleskopsumme: Paare mit Nenner 5, 6 und 7 heben sich auf. Die Anfangsbrüche 1/3 und 1/4 sowie die letzten negativen Brüche 1/8 und 1/9 bleiben in dieser endlichen Teilsumme."><thead><tr><th scope="col">Glied</th>${[3,4,5,6,7,8,9].map(d=>`<th scope="col">${d}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div><div class="visual-legend">${key("keep","Bleibt am Anfang")}${key("pair-5","Paar 5")}${key("pair-6","Paar 6")}${key("pair-7","Paar 7")}${key("tail","Endbrüche")}</div><div class="pair-proof">${[5,6,7].map(d=>`<div class="pair-check pair-${d}">${frac(d,"−")} <span>+</span> ${frac(d)} <span>= 0</span></div>`).join("")}</div><div class="visual-conclusion"><span>Nach dem Kürzen (bis k = 4):</span><span class="visual-math"><span class="keep">${frac(3,"+")} ${frac(4,"+")}</span> <span class="tail">${frac(8,"−")} ${frac(9,"−")}</span></span></div><p class="visual-subtitle">Der äußere Faktor 1/2 gilt für die ganze Summe. Die orangefarbenen Endbrüche bleiben bei dieser Teilsumme stehen, verschwinden aber für N → ∞.</p></div>`;
}
if(name==="quotient"){
return `<div class="study-visual quotient-visual"><div class="visual-heading">Gleiche Faktoren erkennen und kürzen</div><p class="visual-subtitle">Die violetten Faktoren sind identisch. Die blauen Potenzen werden mit der Potenzregel vereinfacht.</p><div class="visual-scroll"><div class="visual-math quotient-equation" aria-label="(k+2)(k+1) q hoch k+1 geteilt durch (k+1)k q hoch k ist gleich (k+2)/k mal q"><span class="stack-fraction wide-fraction"><span><span class="keep">(k+2)</span> <span class="pair-6 cancelled">(k+1)</span> <span class="pair-5">q<sup>k+1</sup></span></span><span><span class="pair-6 cancelled">(k+1)</span> <span class="keep">k</span> <span class="pair-5">q<sup>k</sup></span></span></span><span>=</span><span class="stack-fraction keep"><span>k+2</span><span>k</span></span><span>·</span><span class="pair-5">q</span></div></div><div class="visual-legend">${key("pair-6","Identischer Faktor: kürzen")}${key("pair-5","Potenzregel: q bleibt")}${key("keep","Übrige Faktoren")}</div></div>`;
}
if(name==="taylor-pattern"){
const row=(n,p1,p2,den,cls)=>`<tr><th scope="row">${n}</th><td><span class="pattern-group ${cls}"><i>x</i><sup>${p1}</sup> + <i>x</i><sup>${p2}</sup></span></td><td><span class="pattern-group ${cls}">9<sup>${den}</sup></span></td></tr>`;
return `<div class="study-visual"><div class="visual-heading">Das Muster in Zweiergruppen sehen</div><p class="visual-subtitle">Eine Farbe verbindet jeweils die beiden Potenzen mit ihrem gemeinsamen Nenner.</p><div class="visual-scroll"><table class="pattern-table" aria-label="Taylor-Muster: Zweiergruppen x hoch 2n und x hoch 2n plus 1, Nenner 9 hoch n plus 1"><thead><tr><th scope="col">n</th><th scope="col">Zähler</th><th scope="col">Nenner</th></tr></thead><tbody>${row(0,0,1,1,"pair-5")}${row(1,2,3,2,"pair-6")}${row(2,4,5,3,"pair-7")}${row(3,6,7,4,"tail")}${row("n","2n","2n+1","n+1","keep general-pattern")}</tbody></table></div><p class="visual-subtitle">Die erste Potenz ist immer 2n, die zweite ist 2n+1. Der Nenner beginnt bei 9¹ und wächst zu 9ⁿ⁺¹. Das Minuszeichen steht vor der gesamten Summe.</p></div>`;
}
throw Error("Unknown study visual: "+name);
}
function colorNativeMath(html){return html.replace(/<mi>(q|a|A|B)<\/mi>/g,(_,v)=>`<mi class="math-param-${v}">${v}</mi>`)}
function renderStudyTable({caption,rows},inline){
const [head,...body]=rows;
if(!head||!body.length||head.length<2||rows.some(row=>row.length!==head.length)){
throw Error('Malformed study table: '+caption);
}
const header=head.map(cell=>'<th scope="col">'+inline(cell)+'</th>').join('');
const data=body.map(([label,...cells])=>'<tr><th scope="row">'+inline(label)+'</th>'+cells.map(cell=>'<td>'+inline(cell)+'</td>').join('')+'</tr>').join('');
return '<div class="visual-scroll study-table-wrap" tabindex="0" role="region" aria-label="'+esc(caption)+'"><table class="study-table"><caption>'+esc(caption)+'</caption><thead><tr>'+header+'</tr></thead><tbody>'+data+'</tbody></table></div>';
}
function chapterLink({id,title}){
return '<a href="#'+id+'">'+esc(title.replace(/^Aufgabe /,''))+'</a>';
}
function renderStudyContents(chapters){
const base=chapters.filter(chapter=>chapter.title.startsWith('Aufgabe '));
const variants=chapters.filter(chapter=>chapter.title.startsWith('Variante '));
return '<section class="study-contents" aria-labelledby="stop-inhalt"><h2 id="stop-inhalt">Aufgabenübersicht</h2><div class="study-contents-grid"><div><h3>Basisklausur PI24</h3>'+base.map(chapterLink).join('')+'</div><div><h3>Übungsvarianten</h3>'+variants.map(chapterLink).join('')+'</div></div></section>';
}
function renderPage(raw,tpl,math,{footer='Analysis · Lernskript zur Prüfungsvorbereitung'}={}){
const inline=s=>s.split(/(\$[^$]+\$)/g).map(y=>y.startsWith('$')&&y.endsWith('$')?math(y.slice(1,-1)):esc(y)).join('');
const chapters=[];
let html='',n=0,section=false,sub=0,panel=false,table=null,details=false;
let quickPart='', quickStep=false;
const closeQuickPart=()=> (quickStep?'</div>':'')+(quickPart==='start'?'':'</div></section>');
for(const line of raw.trim().split(/\r?\n/)){
if(table){
if(line==='@endtable'){
html+=renderStudyTable(table,inline);
table=null;
}else if(line.trim()){
table.rows.push(line.split(' | ').map(cell=>cell.trim()));
}
continue;
}
if(line.startsWith('@table ')){table={caption:line.slice(7),rows:[]};continue;}
if(line==='@contents'){html+='{{CHAPTER_DIRECTORY}}';continue;}
if(line.startsWith('# ')){html+='<h1>'+esc(line.slice(2))+'</h1>';continue;}
if(line.startsWith('@subtitle ')){html+='<p class="subtitle">'+esc(line.slice(10))+'</p>';continue;}
if(line==='@quick'){quickPart='start';html+='<div class="quick-solution">';continue;}
if(line==='@endquick'){
html+=closeQuickPart()+'</div>';
quickPart='';quickStep=false;
continue;
}
if(quickPart&&line.startsWith('#### ')){
html+=closeQuickPart()+'<section class="quick-part"><h4>'+esc(line.slice(5))+'</h4><div class="quick-grid">';
quickPart='part';quickStep=false;
continue;
}
if(quickPart&&line.startsWith('##### ')){
if(quickStep)html+='</div>';
quickStep=true;
html+='<div class="quick-step"><h5>'+esc(line.slice(6))+'</h5>';
continue;
}
if(quickPart&&line.startsWith('@tiles ')){
const tiles=line.slice(7).split(' | ').map(item=>{
const [tone,label,value]=item.split(' :: ');
if(!/^(plain|tail|keep|pair-[567])$/.test(tone)||!label||!value)throw Error('Malformed quick solution tile');
return '<div class="quick-tile '+tone+'"><dt>'+inline(label)+'</dt><dd>'+inline(value)+'</dd></div>';
});
html+='<dl class="quick-tiles">'+tiles.join('')+'</dl>';
continue;
}
if(quickPart&&line.startsWith('@formula ')){
html+='<div class="equation quick-formula"><span class="quick-formula-label">Allgemeine Formel</span>'+math(line.slice(9),true)+'</div>';
continue;
}
if(line.startsWith('@details ')){
if(details)throw Error('Nested details');
details=true;
html+='<details class="solution-details"><summary>'+esc(line.slice(9))+'</summary><div class="solution-details-body">';
continue;
}
if(line==='@enddetails'){
if(!details)throw Error('Unmatched details');
details=false;
html+='</div></details>';
continue;
}
if(line.startsWith('## ')&&details)throw Error('Unclosed details');
if(line.startsWith('## ')){if(section)html+='</section>';const id='kapitel-'+ ++n;sub=0;const title=line.slice(3);chapters.push({id,title});html+='<section id="'+id+'" class="chapter"><header class="chapter-head"><span class="eyebrow">PRÜFUNGSVORBEREITUNG</span><h2>'+esc(title)+'</h2></header>';section=true;continue;}
if(line==='@formulas'){if(panel)throw Error('Nested panel');panel=true;html+='<section class="formula-panel" aria-labelledby="formeln-'+n+'"><h3 id="formeln-'+n+'">Allgemeine Formeln</h3><p class="panel-caption">Diese Formeln kennen und auf andere Aufgaben übertragen.</p>';continue;}
if(line==='@endformulas'){if(!panel)throw Error('Unmatched panel');panel=false;html+='</section>';continue;}
if(line.startsWith('@subgroup ')){html+='<h3 class="formula-subgroup">'+inline(line.slice(10))+'</h3>';continue;}
if(line.startsWith('@rule ')){html+='<h4>'+inline(line.slice(6))+'</h4>';continue;}
if(line.startsWith('### ')){
const [,title,id]=line.slice(4).match(/^(.*?)(?: \{#([a-z][a-z0-9-]*)\})?$/);
html+='<h3 id="'+(id??('kapitel-'+n+'-schritt-'+ ++sub))+'">'+esc(title)+'</h3>';
continue;
}
if(line.startsWith('#### ')){html+='<h4>'+esc(line.slice(5))+'</h4>';continue;}
if(line.startsWith('##### ')){html+='<h5>'+esc(line.slice(6))+'</h5>';continue;}
if(line.startsWith('@visual ')){html+=studyVisual(line.slice(8));continue;}
if(line.startsWith('@source ')){html+='<p class="source">'+esc(line.slice(8))+'</p>';continue;}
if(/^!?\$\$/.test(line)){if(!line.endsWith('$$'))throw Error('Math delimiter');const result=line.startsWith('!');html+='<div class="equation'+(result?' result':'')+'">'+(result?'<span class="result-label">ERGEBNIS</span>':'')+math(line.slice(result?3:2,-2),true)+'</div>';continue;}
if(line.trim())html+='<p'+(!section?' class="study-intro"':'')+'>'+inline(line)+'</p>';
}
if(table)throw Error('Unclosed study table');
if(quickPart)throw Error('Unclosed quick solution');
if(details)throw Error('Unclosed details');
if(panel)throw Error('Unclosed panel');if(section)html+='</section>';html+='<p class="footer">'+esc(footer)+'</p>';
return tpl.replace('{{NAV}}',()=>chapters.map(chapterLink).join('')).replace('{{CONTENT}}',()=>html.replace('{{CHAPTER_DIRECTORY}}',()=>renderStudyContents(chapters)));
}
function renderFormulaLibrary(page,tpl){
const nav=page.match(/<nav aria-label="Kapitel">([\s\S]*?)<\/nav>/)?.[1];
if(!nav)throw Error("Chapter navigation not found");
const chapters=new Map([...page.matchAll(/<section id="kapitel-(\d+)" class="chapter"><header class="chapter-head"><span class="eyebrow">[^<]*<\/span><h2>([^<]*)<\/h2>/g)].map(m=>[m[1],m[2]]));
const panels=[...page.matchAll(/<section class="formula-panel" aria-labelledby="formeln-(\d+)">([\s\S]*?)<\/section>/g)];
if(!panels.length||panels.length!==chapters.size||new Set(panels.map(m=>m[1])).size!==panels.length)throw Error("Missing or duplicate general-formula panels");
let sections="",topics="",ruleCount=0,formulaCount=0;
for(const p of panels){
const id=p[1],title=chapters.get(id);
if(!title)throw Error("Formula panel without chapter");
const body=p[2].replace(/^<h3 id="formeln-\d+">Allgemeine Formeln<\/h3><p class="panel-caption">[^<]*<\/p>/,"");
const rules=(body.match(/<h4>/g)||[]).length;
const equations=(body.match(/class="equation(?: result)?"/g)||[]).length;
if(!rules||!equations)throw Error("Empty formula panel: "+id);
ruleCount+=rules;formulaCount+=equations;
topics+='<a href="#formeln-'+id+'">'+title.replace(/^Aufgabe /,"")+'</a>';
sections+='<section id="formeln-'+id+'" class="library-chapter" aria-labelledby="formelthema-'+id+'"><h2 id="formelthema-'+id+'">'+title+'</h2><a class="exercise-link" href="./index.html#kapitel-'+id+'">Zur vollständigen Aufgabe <span aria-hidden="true">↗</span></a><div class="formula-panel">'+body+'</div></section>';
}
const content='<h1>Formelsammlung</h1><p class="subtitle">Alle allgemeinen Formeln auf einen Blick</p><p class="formula-library-intro">Die wichtigsten Rechenregeln und Voraussetzungen aus allen bisher bearbeiteten Aufgaben. Nur allgemeine Formeln, ohne die ausführlichen Musterlösungen.</p><div class="library-meta"><span>'+panels.length+' Themenbereiche · '+ruleCount+' Rechenregeln · '+formulaCount+' Formelblöcke</span><a href="./index.html">Zum Lernskript</a></div><div class="library-topics" aria-label="Formelthemen">'+topics+'</div>'+sections+'<p class="footer">Analysis · Formelsammlung</p>';
return tpl.replace('{{NAV}}',()=>nav.replace(/href="#kapitel-/g,'href="./index.html#kapitel-')).replace('{{CONTENT}}',()=>content);
}
const template=read('template.html');
const semesterOnly=process.argv.includes('--semester');
let page, formulaLibrary;
if(!semesterOnly){
page=colorNativeMath(renderPage(read('lernskript.md'),pageTemplate(template,'oral'),math));
formulaLibrary=renderFormulaLibrary(page,pageTemplate(template,'formulas'));
}
const semesterTemplate=pageTemplate(template,'semester');
const semesterPage=renderPage(read('mathe-3-semester.md'),semesterTemplate,math,{footer:'Statistik und Optimierung · Mathe 3. Semester'});
if(errors.length){console.error('Math errors:',errors);process.exit(1)}
if(!semesterOnly){
fs.writeFileSync(path.join(__dirname,'index.html'),shareMathGlyphs(page));
fs.writeFileSync(path.join(__dirname,'formelsammlung.html'),shareMathGlyphs(formulaLibrary));
}
fs.writeFileSync(path.join(__dirname,'mathe-3-semester.html'),shareMathGlyphs(semesterPage));
console.log('Rendered',count,'formulas; no MathJax errors.');
