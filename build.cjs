const fs=require('node:fs');
const path=require('node:path');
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
function studyVisual(name){
if(name.startsWith('fourier-'))return fourierVisual(name);
if(name.startsWith('least-squares-'))return leastSquaresVisual(name);
if(name==='taylor-derivatives')return taylorDerivatives();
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
function renderPage(raw,tpl,math){
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inline=s=>s.split(/(\$[^$]+\$)/g).map(y=>y.startsWith('$')&&y.endsWith('$')?math(y.slice(1,-1)):esc(y)).join('');
let html='',nav=[],n=0,section=false,sub=0,panel=false;
for(const line of raw.trim().split(/\r?\n/)){
if(line.startsWith('# ')){html+='<h1>'+esc(line.slice(2))+'</h1>';continue;}
if(line.startsWith('@subtitle ')){html+='<p class="subtitle">'+esc(line.slice(10))+'</p>';continue;}
if(line.startsWith('## ')){if(section)html+='</section>';const id='kapitel-'+ ++n;sub=0;const title=line.slice(3);nav.push('<a href="#'+id+'">'+esc(title.replace(/^Aufgabe /,''))+'</a>');html+='<section id="'+id+'" class="chapter"><header class="chapter-head"><span class="eyebrow">PRÜFUNGSVORBEREITUNG</span><h2>'+esc(title)+'</h2></header>';section=true;continue;}
if(line==='@formulas'){if(panel)throw Error('Nested panel');panel=true;html+='<section class="formula-panel" aria-labelledby="formeln-'+n+'"><h3 id="formeln-'+n+'">Allgemeine Formeln</h3><p class="panel-caption">Diese Formeln kennen und auf andere Aufgaben übertragen.</p>';continue;}
if(line==='@endformulas'){if(!panel)throw Error('Unmatched panel');panel=false;html+='</section>';continue;}
if(line.startsWith('@rule ')){html+='<h4>'+inline(line.slice(6))+'</h4>';continue;}
if(line.startsWith('### ')){html+='<h3 id="kapitel-'+n+'-schritt-'+ ++sub+'">'+esc(line.slice(4))+'</h3>';continue;}
if(line.startsWith('#### ')){html+='<h4>'+esc(line.slice(5))+'</h4>';continue;}
if(line.startsWith('@visual ')){html+=studyVisual(line.slice(8));continue;}
if(line.startsWith('@source ')){html+='<p class="source">'+esc(line.slice(8))+'</p>';continue;}
if(/^!?\$\$/.test(line)){if(!line.endsWith('$$'))throw Error('Math delimiter');const result=line.startsWith('!');html+='<div class="equation'+(result?' result':'')+'">'+(result?'<span class="result-label">ERGEBNIS</span>':'')+math(line.slice(result?3:2,-2),true)+'</div>';continue;}
if(line.trim())html+='<p'+(!section?' class="study-intro"':'')+'>'+inline(line)+'</p>';
}
if(panel)throw Error('Unclosed panel');if(section)html+='</section>';html+='<p class="footer">Analysis · Lernskript zur Prüfungsvorbereitung</p>';
return tpl.replace('{{NAV}}',()=>nav.join('')).replace('{{CONTENT}}',()=>html);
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
return tpl.replace("Analysis – Mein Lernskript</title>","Formelsammlung – Analysis</title>").replace("<body>","<body data-view=\"formulas\">").replace('<a class="formula-link" href="./formelsammlung.html">','<a class="formula-link" href="./formelsammlung.html" aria-current="page">').replace('{{NAV}}',()=>nav.replace(/href="#kapitel-/g,'href="./index.html#kapitel-')).replace('{{CONTENT}}',()=>content);
}
const template=read('template.html');
const page=colorNativeMath(renderPage(read('lernskript.md'),template,math));
const formulaLibrary=renderFormulaLibrary(page,template);
if(errors.length){console.error('Math errors:',errors);process.exit(1)}
fs.writeFileSync(path.join(__dirname,'index.html'),page);
fs.writeFileSync(path.join(__dirname,'formelsammlung.html'),formulaLibrary);
console.log('Rendered',count,'formulas; no MathJax errors.');
