/* =====================================================================
   Unit 8 End-of-Unit Review: Quadratic Equations (self-guided)
   Uses the numbers from the Unit 8 Quadratics Review deck, in order (Q1, Q2, Q4–Q9).
   Q3 is moved to the end as Part 2.
   All student-facing content lives in this file, one block per part.
   Polynomials are written as coefficient lists [c, b, a] for a·x² + b·x + c.
   Item types are the same as the other self-guided lessons:
     mc (buttons), multi (checkboxes), fill, table, expr, diamond, area, text, scale
   ===================================================================== */
(function(){
const U=window.U5;
const {factorCheck,diamondCheck,num,parse,poly,pstr,trim,peq}=U;
const M=t=>`<span class="m">${t}</span>`;
const C=t=>`<code>${t}</code>`;

/* ---------- builders ---------- */
const E=(id,q,target,show,more={})=>Object.assign({id,t:'expr',q,check:factorCheck(target,more.opts||{}),show,ph:more.ph||'type the factored form'},more);
const D=(id,prod,sum,q,more={})=>Object.assign({id,t:'diamond',prod,sum,q:q||`Find two numbers that multiply to <b>${prod}</b> and add to <b>${sum}</b>.`,check:diamondCheck(prod,sum)},more);
const K=t=>({k:t});
/* Box (area) model. outer can be one side or a list of sides (2×2 box). Slots are listed in screen order. */
const AR=(id,q,area,more={})=>{const outs=Array.isArray(area.outer)?area.outer:[area.outer],n=area.inner.length;
  const slots=[...area.inner];outs.forEach((o,r)=>{slots.push(o);slots.push(...area.cells.slice(r*n,r*n+n))});
  const ins=slots.filter(x=>typeof x!=='string');const plainS=x=>typeof x==='string'?x.replace(/<[^>]+>/g,''):x.k.replace(/\^2/g,'²').replace(/-/g,'−');
  return Object.assign({id,t:'area',q,area,keys:ins.map(o=>poly(parse(o.k))),show:'Top: '+area.inner.map(plainS).join(', ')+' · Side: '+outs.map(plainS).join(', ')+' · Boxes: '+area.cells.map(plainS).join(', ')},more)};
const MC=(id,q,opts,key,msgs,more={})=>Object.assign({id,t:'mc',q,opts,key,msgs},more);

/* Numbers students type: 8, -2.5, -5/2, −3/4 */
const rnum=s=>{s=String(s??'').trim().replace(/[−–—]/g,'-').replace(/\s+/g,'').replace(/^x=/i,'');if(!s)return null;
  let m=s.match(/^(-?)\(?(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)\)?$/);if(m)return(m[1]?-1:1)*(+m[2])/(+m[3]);
  m=s.match(/^-?\d*\.?\d+$/);return m?+s:null};
const nice=x=>{for(const d of [1,2,3,4,5,6,8]){const n=x*d;if(Math.abs(n-Math.round(n))<1e-9)return d===1?String(Math.round(n)):(Math.round(n)+'/'+d)}return String(+x.toFixed(3))};
/* Solutions in any order. */
const solCheck=sols=>v=>{const got=v.map(rnum);if(got.some(x=>x===null))return{ok:false,msg:'Type a number in each box. Fractions like -5/2 are OK.',blank:got.every(x=>x===null)};
  const left=sols.slice();let hits=0;got.forEach(g=>{const i=left.findIndex(s=>Math.abs(s-g)<1e-6);if(i>=0){left.splice(i,1);hits++}});
  if(hits===sols.length)return{ok:true,msg:`Yes! x = ${sols.map(nice).join(' and x = ')}.`};
  if(hits)return{ok:false,msg:`One is right. Check the other one: set its factor equal to 0 and solve.`};
  return{ok:false,msg:'Not yet. Set each factor equal to 0 and solve. Watch the signs.'}};
/* One number answer per box, in order. */
const nums=(keys,tip)=>v=>{const marks=keys.map((k,i)=>{const g=rnum(v[i]);return g!==null&&Math.abs(g-k)<1e-6});
  if(v.filter(x=>String(x??'').trim()).length<keys.length)return{ok:false,msg:'Fill in every box.',blank:true};
  return marks.every(Boolean)?{ok:true,msg:'Correct!'}:{ok:false,marks,msg:(marks.filter(x=>!x).length===1?'The red box is not right yet.':'The red boxes are not right yet.')+(tip?' '+tip:'')}};
/* A simplified polynomial (adding/subtracting, multiplying out). traps: [[coefs, message]] */
const simpCheck=(target,traps=[])=>v=>{let P;
  try{P=poly(parse(v))}catch(e){return{ok:false,msg:'I couldn’t read that. Type it like 3x^2 - 5x + 2.'}}
  if(/[()]/.test(v))return{ok:false,msg:'Get rid of the parentheses. Write the answer as single terms, like 3x² − 5x + 2.'};
  for(const [t,m] of traps)if(peq(P,t))return{ok:false,msg:m};
  if(peq(P,target))return{ok:true,msg:'Correct! '+pstr(target)};
  const names=['number','x term','x² term'];const bad=[0,1,2].filter(k=>Math.abs((P[k]||0)-(target[k]||0))>1e-9).map(k=>names[k]);
  return{ok:false,msg:`Your ${bad.join(' and your ')} ${bad.length>1?'are':'is'} not right yet. Line up the same colors and watch the signs.`}};
const S=(id,q,target,show,more={})=>Object.assign({id,t:'expr',q,check:simpCheck(target,more.traps||[]),show,ph:more.ph||'type your answer'},more);
const SIGNS=['+','−'];

/* ---------- pictures ---------- */
let CLIP=0;
/* Graph of y = f(x) on a grid. dots: [[x, y, label]] */
function GRAPH(f,{x0,x1,y0,y1,w=240,h=200,sx=1,sy=1,lx=sx,ly=sy,dots=[],xl='x',yl='y',color='var(--blue)',hi=null}={}){
  const X=x=>(x-x0)/(x1-x0)*w,Y=y=>h-(y-y0)/(y1-y0)*h,id='cl'+(++CLIP);let g='';
  for(let x=Math.ceil(x0/sx)*sx;x<=x1+1e-9;x+=sx)g+=`<path d="M${X(x).toFixed(1)} 0V${h}"/>`;
  for(let y=Math.ceil(y0/sy)*sy;y<=y1+1e-9;y+=sy)g+=`<path d="M0 ${Y(y).toFixed(1)}H${w}"/>`;
  let t='';for(let x=Math.ceil(x0/lx)*lx;x<=x1+1e-9;x+=lx)if(Math.abs(x)>1e-9&&X(x)>8&&X(x)<w-8)t+=`<text x="${X(x).toFixed(1)}" y="${(Math.min(h-3,Math.max(11,Y(0)+13))).toFixed(1)}" text-anchor="middle">${+x.toFixed(2)}</text>`;
  for(let y=Math.ceil(y0/ly)*ly;y<=y1+1e-9;y+=ly)if(Math.abs(y)>1e-9&&Y(y)>8&&Y(y)<h-8)t+=`<text x="${(Math.max(3,Math.min(w-20,X(0)-4))).toFixed(1)}" y="${(Y(y)+4).toFixed(1)}" text-anchor="end">${+y.toFixed(2)}</text>`;
  let d='';for(let i=0;i<=240;i++){const x=x0+(x1-x0)*i/240,y=f(x);d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(Math.max(y0-50*(y1-y0),Math.min(y1+50*(y1-y0),y))).toFixed(1)}
  const ax=(x0<=0&&x1>=0?`<path d="M${X(0).toFixed(1)} 0V${h}"/>`:'')+(y0<=0&&y1>=0?`<path d="M0 ${Y(0).toFixed(1)}H${w}"/>`:'');
  const hl=hi?`<path d="M0 ${Y(0).toFixed(1)}H${w}" stroke="var(--orange)" stroke-width="5" opacity=".35"/>`:'';
  const ds=dots.map(([x,y,l,a])=>`<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="6" fill="var(--orange)" stroke="#fff" stroke-width="2"/>${l?`<text x="${(X(x)+(a==='l'?-9:9)).toFixed(1)}" y="${(Y(y)-9).toFixed(1)}" text-anchor="${a==='l'?'end':'start'}" class="dl">${l}</text>`:''}`).join('');
  return `<svg viewBox="-6 -6 ${w+12} ${h+12}" role="img" aria-label="graph"><style>.gt text{font:10px sans-serif;fill:var(--muted)}.dl{font:700 12px sans-serif;fill:var(--orange-ink)}</style><defs><clipPath id="${id}"><rect x="0" y="0" width="${w}" height="${h}"/></clipPath></defs><g stroke="var(--line)" stroke-width="1">${g}</g>${hl}<g stroke="var(--ink)" stroke-width="1.6">${ax}</g><g class="gt">${t}</g><path d="${d}" fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round" clip-path="url(#${id})"/>${ds}<text x="${w-2}" y="${(Y(0)-6).toFixed(1)}" text-anchor="end" font-size="12" font-style="italic" fill="var(--ink)">${xl}</text></svg>`;
}
const FIG=(svg,cap)=>`<figure>${svg}<figcaption>${cap}</figcaption></figure>`;
/* Static box model: rows of cells, optional tints 'a'/'b' */
const BOX=(top,side,cells,tint)=>{const n=top.length;return `<div class="scroll"><table class="area${side.length>1?' area2':''}"><tr><td class="corner">×</td>${top.map(x=>`<th class="top">${x}</th>`).join('')}</tr>${side.map((s,r)=>`<tr><th class="side">${s}</th>${cells.slice(r*n,r*n+n).map((c,j)=>`<td class="cell${tint&&tint[r*n+j]?' t'+tint[r*n+j]:''}">${c}</td>`).join('')}</tr>`).join('')}</table></div>`};
/* Distributing ⇄ factoring arrows */
const ARROWS=(f,s)=>`<div class="arrow2"><div class="big">${f}</div><div><div class="lab fw">distribute →</div><div style="font:700 26px var(--f-ui);color:var(--muted)">⇄</div><div class="lab bw">← factor</div></div><div class="big">${s}</div></div>`;
/* Color chips: c2 = x² terms, c1 = x terms, c0 = numbers */
const CH=(t,k,was)=>`<span class="chip c${k}${was?' was':''}">${t}</span>`;
const FLIP=(before,after)=>`<div class="flip"><span class="neg">−</span><span class="ar">(</span>${before.map(([t,k])=>CH(t,k)).join('')}<span class="ar">)</span><span class="ar">→</span>${after.map(([t,k])=>CH(t,k)).join('')}</div>`;
const ZPP=(a,b)=>`<div class="zpp"><span class="bx">${a}</span>·<span class="bx o">${b}</span> = 0 <span style="color:var(--muted)">→</span> <span class="bx">${a}</span> = 0 <span style="font-size:14px">or</span> <span class="bx o">${b}</span> = 0</div>`;
const STD=`<div class="tip"><b>Remember:</b> standard form is ${M('ax² + bx + c')}. a is in front of x², b is in front of x, c is the number alone. Keep the signs!</div>`;
const sq=x=>x*x;
const STRAT=t=>`<div class="strat"><span class="bulb" aria-hidden="true">💡</span><div><b>Strategy:</b> ${t}</div></div>`;
const ST=(t)=>({t:'story',html:STRAT(t)});

/* the cow pen: square → rectangle */
const PEN=`<svg viewBox="0 0 440 170" class="vis" role="img" aria-label="A square pen x by x becomes a rectangle x plus 5 by x minus 5"><g font-family="Cambria Math,Cambria,serif" font-size="17" fill="var(--ink)" text-anchor="middle">
<rect x="20" y="30" width="110" height="110" fill="var(--good-soft)" stroke="var(--good)" stroke-width="3" rx="4"/><text x="75" y="160">x</text><text x="8" y="90">x</text><text x="75" y="90" font-size="13" font-family="sans-serif" fill="var(--muted)">old pen</text>
<text x="175" y="92" font-size="26" fill="var(--muted)">→</text>
<rect x="215" y="55" width="200" height="72" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="3" rx="4"/><text x="315" y="150" fill="var(--blue-ink)">x + 5 (5 ft longer)</text><text x="205" y="95" text-anchor="end" fill="var(--orange-ink)">x − 5</text><text x="315" y="97" font-size="15" font-family="sans-serif" font-weight="700" fill="var(--blue-ink)">Area = 200 ft²</text></g></svg>`;

/* ===================================================================== */
const SECTIONS=[

/* ---------- START ---------- */
{id:'start',title:'Start',short:'S',items:[
 {t:'learn',title:'Unit 8 review',html:`<div class="vrow3">${FIG(GRAPH(x=>x*x-4,{x0:-4,x1:4,y0:-5,y1:5,w:150,h:150,lx:2,ly:2,dots:[[-2,0],[2,0]]}),'Solve')}${FIG(BOX(['x','+5'],['x','+2'],['x²','5x','2x','10']).replace('class="scroll"','class="scroll" style="transform:scale(.62);transform-origin:top center;height:120px"'),'Factor')}${FIG(`<svg viewBox="0 0 150 150"><g font-family="Cambria Math,serif" font-size="20" text-anchor="middle"><text x="75" y="55" fill="var(--bad)">−( + − )</text><text x="75" y="85" fill="var(--muted)">↓</text><text x="75" y="115" fill="var(--good)">( − + )</text></g></svg>`,'Add & subtract')}</div>
 <ol class="how"><li>Read each <span class="tagl learn">Learn</span> box first.</li><li>Answer, then press <b>Check</b>.</li><li>Stuck? <b>Hint</b>. After two tries: <b>Show me</b>.</li><li>Your work saves by itself.</li></ol>
 <p><b>Typing math:</b> ${C('x^2')} for x², ${C('-')} for minus, ${C('-5/2')} for a fraction.</p>`},
 {t:'learn',title:'Strategy toolkit',html:`<div class="scroll"><table class="tbl kit"><tr><th>If you see…</th><th>Try this</th></tr><tr><td>${M('x² = a number')}</td><td>Square root both sides (remember <b>±</b>)</td></tr><tr><td>${M('x² + bx + c')}</td><td>Two numbers that <b>multiply to c</b> and <b>add to b</b></td></tr><tr><td>${M('a² − b²')}</td><td>Difference of squares: ${M('(a + b)(a − b)')}</td></tr><tr><td>${M('ax² + bx + c')}, a ≠ 1</td><td>Multiply a·c, split the middle term, group</td></tr><tr><td>A product = 0</td><td>Zero product property: set each factor = 0</td></tr><tr><td>How many real solutions?</td><td>Does it cross the x-axis? Twice (2), once (1), never (0)</td></tr></table></div>${STRAT('<b>First move:</b> get one side equal to 0 before you factor.')}`},
 {id:'s1',t:'expr',q:`Practice typing. Type ${M('x² − 9')}.`,ph:'x^2 - 9',check:v=>{try{return pstr(poly(parse(v)))==='x² − 9'?{ok:true,msg:'Perfect. You are ready.'}:{ok:false,msg:'The box reads that as '+pstr(poly(parse(v)))+'. Try again.'}}catch(e){return{ok:false,msg:'Type x^2 - 9, or press x² then type - 9.'}}},show:'x^2 - 9'}
]},

/* ---------- Q1: HOW MANY SOLUTIONS (Desmos) ---------- */
{id:'q1',title:'Q1',short:'A',name:'How many solutions?',tech:true,items:[
 {t:'learn',title:'Solutions = x-intercepts',html:`<div class="vrow3">${FIG(GRAPH(x=>x*x-4,{x0:-4,x1:4,y0:-5,y1:5,w:150,h:150,lx:2,ly:2,dots:[[-2,0],[2,0]],hi:1}),'<b>2</b>solutions')}${FIG(GRAPH(x=>(x-1)*(x-1),{x0:-4,x1:4,y0:-5,y1:5,w:150,h:150,lx:2,ly:2,dots:[[1,0]],hi:1}),'<b>1</b>solution')}${FIG(GRAPH(x=>x*x+2,{x0:-4,x1:4,y0:-5,y1:5,w:150,h:150,lx:2,ly:2,hi:1}),'<b>0</b>solutions')}</div>
 <p style="text-align:center">Count where the graph touches the <b style="color:var(--orange-ink)">x-axis</b>: twice, once, or never.</p>`},
 {t:'learn',title:'How to use Desmos',html:`<ol class="steps-list"><li>Move everything to one side so the other side is <b>0</b>.<div class="work">x² = 9 &nbsp;→&nbsp; x² − 9 = 0</div></li><li>Press the orange <b>DESMOS</b> button. Type ${C('y = x^2 - 9')}</li><li>Count the x-intercepts.</li></ol>`},
 MC('d1',`<span class="parttag">Q1a</span> ${M('x² = 1')} &nbsp;Graph ${C('y = x^2 - 1')}. How many x-intercepts?`,['0','1','2'],2,['Look again. The graph dips below the x-axis.','It crosses at two points: −1 and 1.','Yes: x = −1 and x = 1. 2 solutions.'],{hint:'Subtract 1 from both sides first. Or ask: what number, squared, is 1?'}),
 MC('d2',`<span class="parttag">Q1b</span> ${M('x² = 0')} &nbsp;Graph ${C('y = x^2')}. How many x-intercepts?`,['0','1','2'],1,['It touches the x-axis at (0, 0).','Yes: it only touches at x = 0. 1 solution. (+0 and −0 are the same number.)','Zoom in. It only touches at one point.'],{hint:'Where is the bottom of the U?'}),
 MC('d3',`<span class="parttag">Q1c</span> ${M('x² = −4')} &nbsp;Graph ${C('y = x^2 + 4')}. How many x-intercepts?`,['0','1','2'],0,['Yes: the graph stays above the x-axis. A real number squared is never negative.','The lowest point is (0, 4). Does it reach the x-axis?','The lowest point is (0, 4). Does it reach the x-axis?'],{hint:'Add 4 to both sides: x² + 4 = 0.'}),
 {t:'learn',title:'Check it with square roots',html:`${STRAT('Square root both sides. Ask: what number, squared, gives the right side?')}<div class="vrow3"><div class="mcard"><div class="mh">${M('x² = 1')}</div><div>1² = 1 and (−1)² = 1</div><div class="ans">x = ±1<br><b>2</b> solutions</div></div><div class="mcard"><div class="mh">${M('x² = 0')}</div><div>+0 and −0 are the same</div><div class="ans">x = 0<br><b>1</b> solution</div></div><div class="mcard"><div class="mh">${M('x² = −4')}</div><div>A square is never negative</div><div class="ans">No real solution<br><b>0</b> solutions</div></div></div>`},
 {id:'d4',t:'fill',q:'Extra practice: use square roots. How many real solutions?',parts:[M('x² = 49'),{w:56},'\n',M('x² = −9'),{w:56},'\n',M('5x² = 0'),{w:56}],check:nums([2,0,1],'Positive → 2, zero → 1, negative → 0.'),show:'2, 0, 1',hint:'x² = 49 → x = ±7. Nothing squared is −9. 5x² = 0 → x = 0.'}
]},

/* ---------- Q2: READ THE GRAPH ---------- */
{id:'q2',title:'Q2',short:'B',name:'How many real solutions?',tech:true,items:[
 ST('For y = x² + 8x + 17, set y = 0. Then graph it (use Desmos!) or complete the square.'),
 {t:'learn',title:'Here is the graph of y = x² + 8x + 17',html:`${GRAPH(x=>x*x+8*x+17,{x0:-9,x1:1,y0:-2,y1:18,w:300,h:260,sy:2,ly:4,dots:[[-4,1,'(−4, 1)']],hi:1}).replace('<svg','<svg class="vis"')}<p style="text-align:center">Solutions to ${M('x² + 8x + 17 = 0')} are where <b>y = 0</b>: on the <b style="color:var(--orange-ink)">x-axis</b>.</p>`},
 MC('g1','Where are the solutions on a graph?',['Where it touches the x-axis','Where it crosses the y-axis','At the lowest point'],0,['Yes. On the x-axis, y = 0.','That is the y-intercept. There x = 0, not y = 0.','That is the vertex.']),
 MC('g2','Does this graph cross the x-axis?',['Yes, twice','Yes, once','No'],2,['Look at the orange line. The curve stays above it.','Look at the orange line. The lowest point is (−4, 1).','Right. The lowest point is (−4, 1), above the x-axis.'],{hint:'Graph y = x^2 + 8x + 17 in Desmos. Does it cross the x-axis?'}),
 {t:'learn',title:'Another way: complete the square',html:`<div class="work">x² + 8x + 16 + 1 = 0<br>(x + 4)² + 1 = 0<br>(x + 4)² = −1 <span class="note2">a square can’t be negative!</span></div>`},
 MC('g3',`<span class="parttag">Q2</span> Which is <b>true</b> about the solutions to ${M('x² + 8x + 17 = 0')}?`,['The equation has no real solutions.','The equation has one real solution: 17','The equation has two real solutions: −4 and 0','The equation has infinitely many real solutions.'],0,['Correct! It never crosses the x-axis, so there are no real solutions.','17 is the y-intercept (where x = 0), not a solution.','(−4, 1) is the vertex and 0 is where it crosses the y-axis. Neither is on the x-axis.','A parabola can cross the x-axis at most 2 times.'],{hint:'Does it cross the x-axis? Twice (2), once (1), never (0).'})
]},

/* ---------- Q4: FACTORING ---------- */
{id:'q4',title:'Q4',short:'F',name:'Factoring',items:[
 ST('Find two numbers that multiply to c and add to b. With no middle term, look for a difference of squares.'),
 {t:'learn',title:'Factoring is distributing backward',html:`${ARROWS('(x + 2)(x + 5)','x² + 7x + 10')}${BOX(['x','+5'],['x','+2'],['x²','5x','2x','10'],['','a','a','b'])}<p style="text-align:center"><b>Distribute:</b> fill the boxes. &nbsp;<b>Factor:</b> start with the boxes, find the outside.</p>`},
 AR('f1',`<b>Distribute.</b> Fill the boxes for ${M('(x + 3)(x + 4)')}.`,{inner:['x','+4'],outer:['x','+3'],cells:[K('x^2'),K('4x'),K('3x'),K('12')]},{tip:'Multiply the side by the top for each box.',hint:'Top-left: x · x. Top-right: x · 4. Bottom-left: 3 · x. Bottom-right: 3 · 4.'}),
 MC('f2',`Add the boxes. ${M('(x + 3)(x + 4)')} = ?`,['x² + 7x + 12','x² + 12x + 7','x² + 12','x² + 7x + 7'],0,['Yes: 4x + 3x = 7x.','The two x boxes add: 4x + 3x = 7x. The number box is 12.','You lost the x boxes: 4x + 3x.','3 · 4 = 12.']),
 {t:'learn',title:'Now go backward',html:`${ARROWS('( ? )( ? )','x² + 7x + 10')}${BOX(['?','?'],['?','?'],['x²','5x','2x','10'],['','a','a','b'])}<p style="text-align:center">x · x = x². &nbsp;The number boxes: 2 · 5 = 10.</p>`},
 AR('f3',`<b>Factor.</b> The boxes are ${M('x² + 7x + 10')}. What goes on top and on the side?`,{inner:[K('x'),K('5')],outer:[K('x'),K('2')],cells:['x²','5x','2x','10']},{tip:'What times x = 5x? What times x = 2x?',hint:'Top: x and 5. Side: x and 2. Check: 2 · 5 = 10.'}),
 E('f4',`So ${M('x² + 7x + 10')} = ?`,[10,7,1],'(x + 2)(x + 5)',{hint:'Write (side)(top): (x + 2)(x + 5).'}),
 AR('f5',`<b>Factor.</b> Negatives work the same way: ${M('x² + 2x − 15')}`,{inner:[K('x'),K('5')],outer:[K('x'),K('-3')],cells:['x²','5x','−3x','−15']},{tip:'Keep the sign: what times x = −3x?',hint:'Top: x and 5. Side: x and −3. Check: −3 · 5 = −15.'}),
 E('f6',`So ${M('x² + 2x − 15')} = ?`,[-15,2,1],'(x + 5)(x − 3)'),
 {t:'learn',title:'Shortcut: multiply & add',html:`<div class="split"><div>${STD}<p>For ${M('x² + bx + c')}: find two numbers that <b>multiply to c</b> and <b>add to b</b>.</p><div class="work">x² + 7x + 10<br>2 · 5 = 10 ✓ &nbsp; 2 + 5 = 7 ✓<br>= (x + 2)(x + 5)</div></div><div class="diamond" style="width:180px;height:180px"><svg viewBox="0 0 240 240" aria-hidden="true"><path d="M20 20L220 220M220 20L20 220" stroke="currentColor" stroke-width="3"/></svg><div class="dtop"><small>multiply to</small><b>10</b></div><div class="dbot"><small>add to</small><b>7</b></div><div style="position:absolute;left:0;top:50%;transform:translateY(-50%);font:700 22px var(--f-ui);background:var(--paper);padding:4px 10px;border-radius:8px">2</div><div style="position:absolute;right:0;top:50%;transform:translateY(-50%);font:700 22px var(--f-ui);background:var(--paper);padding:4px 10px;border-radius:8px">5</div></div></div>`},
 D('f7',-12,-4,`${M('x² − 4x − 12')}: multiply to <b>−12</b>, add to <b>−4</b>.`,{hint:'One positive, one negative. The bigger one is negative. Pairs of 12: 1·12, 2·6, 3·4.',show:'−6 and 2'}),
 E('f8',`<span class="parttag">Q4b</span> Factor ${M('x² − 4x − 12')}.`,[-12,-4,1],'(x − 6)(x + 2)',{hint:'Multiply to −12, add to −4. Use −6 and 2.'}),
 D('f9',6,-7,`${M('x² − 7x + 6')}: multiply to <b>6</b>, add to <b>−7</b>.`,{hint:'Both negative. Pairs of 6: 1·6, 2·3.',show:'−6 and −1'}),
 E('f10',`<span class="parttag">Q4c</span> Factor ${M('x² − 7x + 6')}.`,[6,-7,1],'(x − 6)(x − 1)',{hint:'Multiply to 6, add to −7. Use −6 and −1.'}),
 {t:'story',html:`<h2>Extra practice</h2><p>Multiply to c, add to b. Check by distributing.</p>`},
 E('f11',`Factor ${M('x² + 9x + 20')}.`,[20,9,1],'(x + 4)(x + 5)',{hint:'Multiply to 20, add to 9.'}),
 E('f12',`Factor ${M('x² − 5x − 24')}.`,[-24,-5,1],'(x − 8)(x + 3)',{hint:'Multiply to −24, add to −5: −8 and 3.'}),
 E('f13',`Factor ${M('x² − 10x + 21')}.`,[21,-10,1],'(x − 3)(x − 7)',{hint:'Multiply to 21, add to −10: both negative.'}),
 {t:'learn',title:'Special pattern: difference of squares',html:`${BOX(['x','−3'],['x','+3'],['x²','−3x','3x','−9'],['','a','a','b'])}<p style="text-align:center">−3x + 3x = 0. The middle <b style="color:var(--orange-ink)">cancels</b>!</p><div class="big">x² − 9 = (x + 3)(x − 3)</div><div class="tip">Square − square → <b>(√ + √)(√ − √)</b></div>`},
 AR('f14',`<b>Distribute.</b> Fill the boxes for ${M('(x + 6)(x − 6)')}.`,{inner:['x','−6'],outer:['x','+6'],cells:[K('x^2'),K('-6x'),K('6x'),K('-36')],tint:['','a','a','b']},{tip:'6 · (−6) = −36.'}),
 MC('f15',`So ${M('(x + 6)(x − 6)')} = ?`,['x² − 36','x² − 12x − 36','x² + 36','x² − 6'],0,['Yes. −6x + 6x = 0, so the middle is gone.','−6x + 6x = 0, not −12x.','6 · (−6) is negative.','6 · 6 = 36.']),
 E('f16',`Practice: factor ${M('x² − 49')}.`,[-49,0,1],'(x + 7)(x − 7)',{hint:'√49 = 7. Write (x + 7)(x − 7).'}),
 E('f17',`<span class="parttag">Q4a</span> Factor ${M('x² − 25')}.`,[-25,0,1],'(x + 5)(x − 5)',{hint:'Difference of squares: x² − 5². Write (x + 5)(x − 5).'}),
 {id:'f18',t:'fill',q:`${M('4x² − ¹⁄₄')} is a difference of squares too. Both terms are perfect squares. Find each square root.`,parts:['4x² = (',{w:70},')²','\n','1/4 = (',{w:70},')²'],check:v=>{if(!String(v[0]||'').trim()||!String(v[1]||'').trim())return{ok:false,msg:'Fill in both boxes.',blank:true};let a;try{a=poly(parse(v[0]))}catch(e){a=null}const b=rnum(v[1]);const ok1=a&&peq(a.map(Math.abs),[0,2]),ok2=b!==null&&Math.abs(Math.abs(b)-0.5)<1e-9;return ok1&&ok2?{ok:true,msg:'Yes: 2x · 2x = 4x² and 1/2 · 1/2 = 1/4.'}:{ok:false,marks:[!!ok1,!!ok2],msg:'What times itself makes it? √4 = 2.'}},show:'2x and 1/2',hint:'Type 2x in the first box and 1/2 in the second.'},
 E('f19',`<span class="parttag">Q4e</span> Factor ${M('4x² − ¹⁄₄')}. Type the fraction as ${C('1/2')}.`,[-1/4,0,4],'(2x + 1/2)(2x − 1/2)',{opts:{frac:true},kb:['x','x²','(',')','+','−','/'],hint:'4x² = (2x)² and 1/4 = (1/2)². So (2x + 1/2)(2x − 1/2).'}),
 E('f20',`Extra practice: factor ${M('9x² − ¹⁄₁₆')}.`,[-1/16,0,9],'(3x + 1/4)(3x − 1/4)',{opts:{frac:true},kb:['x','x²','(',')','+','−','/'],hint:'9x² = (3x)² and 1/16 = (1/4)².'}),
 ST('A difference of squares needs subtraction. A sum of squares does not factor with real numbers.'),
 {t:'learn',title:'When it cannot be done',html:`<p>${M('x² + 2x + 5')}: multiply to <b>5</b>, add to <b>2</b>.</p><div class="scroll"><table class="tbl" style="margin:6px auto"><tr><th>Pair</th><th>Sum</th><th></th></tr><tr><td>1, 5</td><td>6</td><td>✗</td></tr><tr><td>−1, −5</td><td>−6</td><td>✗</td></tr></table></div><p style="text-align:center">No pair works → <b>cannot be done</b>.</p><div class="tip">${M('x² + 9')} is a <b>sum</b> of squares: it can’t be factored. Only a <b>difference</b> (minus) works.</div>`},
 MC('f21',`<span class="parttag">Q4d</span> Factor ${M('x² + 16')}.`,['(x + 4)(x − 4)','(x + 4)(x + 4)','(x + 16)(x + 1)','cannot be done'],3,['Check: (x + 4)(x − 4) = x² − 16, not x² + 16.','Check: (x + 4)(x + 4) = x² + 8x + 16.','Check: (x + 16)(x + 1) = x² + 17x + 16.','Right. It is a sum, not a difference. No two real numbers multiply to 16 and add to 0.'],{hint:'This is a sum, not a difference. Can two numbers multiply to 16 and add to 0?'}),
 {id:'f22',t:'multi',q:'Extra practice: which ones <b>can</b> be factored? Pick all.',opts:[M('x² − 36'),M('x² + 25'),M('x² + 5x + 6'),M('x² + x + 1'),M('x² − 2x − 8')],key:[0,2,4],hint:'Difference of squares works. Sum of squares doesn’t. For the others, look for multiply & add.',why:'x² − 36 = (x + 6)(x − 6), x² + 5x + 6 = (x + 2)(x + 3), x² − 2x − 8 = (x − 4)(x + 2).'}
]},

/* ---------- Q5: COW PEN ---------- */
{id:'q5',title:'Q5',short:'P',name:'The cow pen',items:[
 ST('The square pen has side x. The new pen is a rectangle: (x + 5)(x − 5) = 200. Expand and solve.'),
 {t:'learn',title:'Same fence, new shape',html:`${PEN}<div class="big">(x + 5)(x − 5) = 200</div><p style="text-align:center">Area of a rectangle = <b>length × width</b></p>`},
 MC('p1',`<span class="parttag">Q5a</span> What do ${M('(x + 5)')} and ${M('(x − 5)')} represent?`,['The new length (5 ft longer) and new width (5 ft shorter)','The area of the new pen','The perimeter of the old pen','The side of the old pen'],0,['Yes. Length × width = area = 200.','200 is the area. These two multiply to make it.','Perimeter adds sides. Here the two are multiplied.','The old side is x.']),
 {id:'p2',t:'text',q:'Write your answer to Q5a in your own words, with units.',hint:'(x + 5) is one side of the new pen, in feet. (x − 5) is the other side.',sample:'(x + 5) is the new length, 5 ft longer than before, and (x − 5) is the new width, 5 ft shorter, in feet.'},
 S('p3',`<span class="parttag">Q5b</span> Multiply out ${M('(x + 5)(x − 5)')}.`,[-25,0,1],'x² − 25',{hint:'Difference of squares: the middle cancels. 5 · (−5) = −25.',traps:[[[25,0,1],'Check the sign: 5 · (−5) = −25.'],[[-25,10,1],'The middle terms cancel: −5x + 5x = 0.']]}),
 {id:'p4',t:'fill',q:'Now solve.',parts:['x² − 25 = 200','\n','x² =',{w:70},'\n','x =',{w:70},'feet'],check:nums([225,15],'Add 25 to both sides, then take the square root.'),show:'x² = 225, x = 15',hint:'x² = 225, so x = ±15. A length can’t be negative.'},
 MC('p5','Why not x = −15?',['A side length can’t be negative','−15 doesn’t work in the equation','You only use the first answer'],0,['Right. The original side is 15 ft. Check: 20 × 10 = 200 ✓','(−15)² = 225 too. It works in the equation, but not for a fence.','Both are solutions. Only one makes sense here.'])
]},

/* ---------- Q6: SOLVE ---------- */
{id:'q6',title:'Q6',short:'Z',name:'Solve',items:[
 ST('Make one side 0, factor, then set each factor equal to 0.'),
 {t:'learn',title:'Zero product property',html:`${ZPP('A','B')}<ol class="steps-list"><li>Get <b>0</b> on one side.</li><li>Factor.</li><li>Set each factor = 0 and solve.</li></ol>`},
 {id:'z1',t:'fill',q:`<span class="parttag">Q6b</span> Solve ${M('(x + 2)(2x − 10) = 0')}. It’s already factored!${ZPP('x + 2','2x − 10')}`,parts:['x =',{w:80},'or x =',{w:80}],check:solCheck([-2,5]),show:'x = −2 or x = 5',hint:'x + 2 = 0 → x = −2. 2x − 10 = 0 → 2x = 10 → x = 5.'},
 {id:'z2',t:'fill',q:`<span class="parttag">Q6a</span> ${M('x² + 14x = −48')}. Get 0 on one side.`,parts:['x² + 14x +',{w:60},'= 0'],check:nums([48],'Add 48 to both sides.'),show:'x² + 14x + 48 = 0',hint:'Add 48 to both sides.'},
 D('z3',48,14,null,{show:'6 and 8',hint:'Both positive. Pairs of 48: 1·48, 2·24, 3·16, 4·12, 6·8.'}),
 {id:'z4',t:'fill',q:`${M('(x + 6)(x + 8) = 0')}. Solve.`,parts:['x =',{w:80},'or x =',{w:80}],check:solCheck([-6,-8]),show:'x = −6 or x = −8',hint:'x + 6 = 0 → x = −6.'},
 D('z5',36,15,`<span class="parttag">Q6c</span> ${M('x² + 15x + 36 = 0')}. Multiply to <b>36</b>, add to <b>15</b>.`,{show:'12 and 3',hint:'12 · 3 = 36 and 12 + 3 = 15.'}),
 {id:'z6',t:'fill',q:`${M('(x + 12)(x + 3) = 0')}. Solve.`,parts:['x =',{w:80},'or x =',{w:80}],check:solCheck([-12,-3]),show:'x = −12 or x = −3'},
 {id:'z7',t:'fill',q:`<span class="parttag">Q6d</span> ${M('x² + 4x + 10 = 6')}. Get 0 on one side.`,parts:['x² + 4x +',{w:60},'= 0'],check:nums([4],'Subtract 6 from both sides: 10 − 6 = ?'),show:'x² + 4x + 4 = 0',hint:'Subtract 6 from both sides.'},
 D('z8',4,4,null,{show:'2 and 2',hint:'The two numbers can be the same!'}),
 {id:'z9',t:'fill',q:`${M('(x + 2)(x + 2) = 0')}, which is ${M('(x + 2)² = 0')}. Both factors are the same, so there is only <b>one</b> solution.`,parts:['x =',{w:80}],check:solCheck([-2]),show:'x = −2 (one solution)',hint:'x + 2 = 0.'},
 {t:'learn',title:'When a is not 1',html:`${STRAT('Get 0 on one side first. When a ≠ 1, split the middle term and factor by grouping.')}${STD}<div class="work">Example: 2x² + 5x − 3 = 0 <span class="note2">a·c = 2 · (−3) = −6</span><br>numbers: 6 and −1 <span class="note2">multiply −6, add 5</span><br>2x² + 6x − x − 3 = 0 <span class="note2">split the middle</span><br>2x(x + 3) − 1(x + 3) = 0 <span class="note2">group</span><br>(x + 3)(2x − 1) = 0</div>`},
 D('z10',12,-8,`<span class="parttag">Q6e</span> ${M('3x² − 8x + 4 = 0')}. Multiply to <b>a·c = 12</b>, add to <b>−8</b>.`,{show:'−6 and −2',hint:'a·c = 3 · 4 = 12. Both negative.'}),
 E('z11',`Split and group: ${M('3x² − 6x − 2x + 4')} = ?`,[4,-8,3],'(3x − 2)(x − 2)',{hint:'3x(x − 2) − 2(x − 2) = (3x − 2)(x − 2).'}),
 {id:'z12',t:'fill',q:`${M('(3x − 2)(x − 2) = 0')}. Solve.`,parts:['x =',{w:80},'or x =',{w:80}],check:solCheck([2/3,2]),show:'x = 2/3 or x = 2',hint:'3x − 2 = 0 → 3x = 2 → x = 2/3.'}
]},

/* ---------- Q7: FACTOR TO SOLVE ---------- */
{id:'q7',title:'Q7',short:'R',name:'Factor out the GCF',items:[
 ST('When every term has an x, factor it out. <b>Never divide by a variable.</b>'),
 {t:'learn',title:'Why factoring helps',html:`<div class="big">x² + 10x = 0</div><div class="arrowdown">factor out x ↓</div>${ZPP('x','x + 10')}`},
 {id:'r1',t:'fill',q:`<span class="parttag">Q7a</span> Solve ${M('x(x + 10) = 0')}.`,parts:['x =',{w:80},'or x =',{w:80}],check:solCheck([0,-10]),show:'x = 0 or x = −10',hint:'x = 0 or x + 10 = 0.'},
 MC('r2','Why does factored form help?',['If two things multiply to 0, one of them must be 0','You can divide both sides by x','It makes the numbers smaller'],0,['Yes. Then you solve x = 0 and x + 10 = 0.','Dividing by x would lose x = 0.','It splits one hard equation into two easy ones.']),
 {id:'r3',t:'text',q:'Explain in your own words how factored form helps you solve.',hint:'Use the words “multiply”, “0” and “each factor”.',sample:'x(x + 10) = 0 is a product equal to 0, so one factor must be 0: x = 0 or x + 10 = 0.'},
 {id:'r4',t:'fill',q:`<span class="parttag">Q7b</span> Solve ${M('2x² = 14x')}. Step 1: get 0 on one side.`,parts:['2x² −',{w:60},'x = 0'],check:nums([14]),show:'2x² − 14x = 0',hint:'Subtract 14x from both sides.'},
 E('r5',`Step 2: factor out the GCF from ${M('2x² − 14x')}.`,[0,-14,2],'2x(x − 7)',{opts:{gcf:true},hint:'GCF is 2x. 2x times what = 2x²? 2x times what = −14x?'}),
 {id:'r6',t:'fill',q:`Step 3: ${M('2x(x − 7) = 0')}. Solve.`,parts:['x =',{w:80},'or x =',{w:80}],check:solCheck([0,7]),show:'x = 0 or x = 7',hint:'2x = 0 → x = 0.'},
 MC('r7','<span class="parttag">Q7c</span> If you divide both sides of 2x² = 14x by 2x, you get x = 7. What goes wrong?',['The solution x = 0 gets lost','You get the wrong answer for x = 7','Nothing goes wrong'],0,['Right. It assumes x isn’t 0, because you can’t divide by 0.','x = 7 is still right. Something is missing.','You found x = 7. What other solution did you find above?']),
 {id:'r8',t:'text',q:'Explain Q7c in your own words.',hint:'Dividing gives only x = 7. It assumes x is not 0, because you can’t divide by 0.',sample:'Dividing by 2x only works if 2x isn’t 0. When x = 0 you’d divide by 0, so the solution x = 0 gets lost.'}
]},

/* ---------- Q8: MAX PROFIT ---------- */
{id:'q8',title:'Q8',short:'M',name:'Fundraiser profit',items:[
 ST('For p(x) = (−6x + 24)(x − 24), find the zeros first. The vertex is halfway between them.'),
 {t:'learn',title:'p(x) = (−6x + 24)(x − 24)',html:`${GRAPH(x=>(-6*x+24)*(x-24),{x0:0,x1:30,y0:-300,y1:800,w:300,h:220,sx:2,sy:100,lx:4,ly:200,dots:[[4,0,'$0','l'],[24,0,'$0'],[14,600,'max?']],xl:'price',hi:1}).replace('<svg','<svg class="vis"')}<p style="text-align:center">It opens <b>down</b>, so the vertex is the <b>highest</b> point: the max.</p>`},
 {id:'m1',t:'fill',q:'<span class="parttag">Q8b</span> Profit of $0: set each factor = 0.',parts:['−6x + 24 = 0 → x =',{w:64},'\n','x − 24 = 0 → x =',{w:64}],check:nums([4,24],'−6x = −24 → x = 4.'),show:'4 and 24',hint:'−6x + 24 = 0, so −6x = −24.'},
 MC('m2','What do the zeros mean?',['Ticket prices of $4 and $24 make $0 profit','The theater sells 4 and 24 tickets','The profit is $4 and $24'],0,['Yes. At those prices the profit is $0.','x is the ticket price, not the number of tickets.','p(x) = 0 there, so the profit is $0.']),
 {id:'m3',t:'fill',q:'<span class="parttag">Q8a</span> The vertex is halfway between the zeros:',parts:['x = (4 + 24) ÷ 2 =',{w:64}],check:nums([14]),show:'14',hint:'Add, then divide by 2.'},
 {id:'m4',t:'fill',q:'Plug in x = 14 to find the max profit.',parts:['p(14) = (−6·14 + 24)(14 − 24) = (',{w:64},')(',{w:64},') = $',{w:80}],check:nums([-60,-10,600],'−6 · 14 = −84. −84 + 24 = ?'),show:'(−60)(−10) = $600',hint:'Negative × negative = positive.'},
 MC('m5','So the vertex (14, 600) means…',['A $14 ticket gives the maximum profit, $600','A $600 ticket gives a profit of $14','14 tickets give $600'],0,['Yes!','x is the price and p is the profit.','x is the price, not the number of tickets.'])
]},

/* ---------- Q9: ADD & SUBTRACT ---------- */
{id:'q9',title:'Q9',short:'P9',name:'Add & subtract',items:[
 ST('Combine like terms. When subtracting, change the sign of <b>every</b> term in the second group.'),
 {t:'learn',title:'Combine the same colors',html:`<div class="flip">${CH('x²',2)}${CH('−4x',1)}${CH('+10',0)}<span class="ar">+</span>${CH('x²',2)}${CH('+12x',1)}${CH('−10',0)}</div><p style="text-align:center">${CH('x²',2)} with ${CH('x²',2)} &nbsp; ${CH('x',1)} with ${CH('x',1)} &nbsp; ${CH('number',0)} with ${CH('number',0)}</p>`},
 {id:'n1',t:'fill',q:`<span class="parttag">Q9a</span> ${M('(x² − 4x + 10) + (x² + 12x − 10)')}`,parts:[CH('x²',2),'1 + 1 =',{w:64},'\n',CH('x',1),'−4 + 12 =',{w:64},'\n',CH('number',0),'10 + (−10) =',{w:64}],check:nums([2,8,0],'Use a number line for the negatives.'),show:'2, 8, 0',hint:'x² means 1x². −4 + 12: start at −4, move right 12.'},
 S('n2','Write the answer to Q9a.',[0,8,2],'2x² + 8x',{hint:'2x² + 8x + 0 is just 2x² + 8x.'}),
 {t:'learn',title:'Subtracting: the minus flips EVERY sign',html:`${FLIP([['−3x²',2],['+21x',1],['−20',0]],[['+3x²',2],['−21x',1],['+20',0]])}<div class="tip"><b>−( )</b> means multiply every term by −1. &nbsp;<b>+</b> becomes <b>−</b> and <b>−</b> becomes <b>+</b>.</div><p style="text-align:center">Flip <b>all</b> of them, not just the first!</p>`},
 {id:'n3',t:'fill',q:`Flip the signs: ${M('−(x² + 3x − 7)')}`,parts:['=',SIGNS,'x²',SIGNS,'3x',SIGNS,'7'],key:['−','−','+'],tip:'Every sign flips: + → −, − → +.',hint:'x² has a hidden + in front. It flips to −.'},
 {id:'n4',t:'fill',q:`Flip the signs: ${M('−(5x² − 2x + 8)')}`,parts:['=',SIGNS,'5x²',SIGNS,'2x',SIGNS,'8'],key:['−','+','−'],tip:'Every sign flips: + → −, − → +.'},
 {id:'n5',t:'fill',q:`Flip the signs: ${M('−(−2x² + 4x − 9)')}`,parts:['=',SIGNS,'2x²',SIGNS,'4x',SIGNS,'9'],key:['+','−','+'],tip:'A minus times a minus is a plus.'},
 {id:'n6',t:'fill',q:`<span class="parttag">Q9b</span> ${M('(9x² − 7x + 10) − (−3x² + 21x − 20)')}. Step 1: drop the parentheses.`,parts:['= 9x² − 7x + 10',SIGNS,'3x²',SIGNS,'21x',SIGNS,'20'],key:['+','−','+'],tip:'The first group stays the same. Flip every sign in the second group.',hint:'−(−3x²) = +3x², −(+21x) = −21x, −(−20) = +20.'},
 S('n7','Step 2: combine like terms. Answer to Q9b:',[30,-28,12],'12x² − 28x + 30',{hint:'x²: 9 + 3 = 12. x: −7 − 21 = −28. Numbers: 10 + 20 = 30.',traps:[[[-10,14,12],'Only the first sign got flipped. −(+21x) = −21x and −(−20) = +20.'],[[-10,14,6],'Flip every sign in the second group, starting with −(−3x²) = +3x².'],[[30,14,12],'−(+21x) = −21x.']]}),
 {t:'story',html:`<h2>Extra practice: subtracting</h2>${FLIP([['a',2],['b',1],['c',0]],[['−a',2],['−b',1],['−c',0]])}<p>Flip every sign in the second group, then combine the same colors.</p>`},
 S('n8',`${M('(3x² + 2x − 4) − (x² − 6x + 1)')}`,[-5,8,2],'2x² + 8x − 5',{hint:'= 3x² + 2x − 4 − x² + 6x − 1',traps:[[[-3,-4,2],'Flip every sign in the second group: −(−6x) = +6x and −(+1) = −1.']]}),
 S('n9',`${M('(x² − 7) − (−2x² + 3x − 5)')}`,[-2,-3,3],'3x² − 3x − 2',{hint:'= x² − 7 + 2x² − 3x + 5',traps:[[[-12,3,-1],'Flip every sign in the second group: −(−2x²) = +2x².']]}),
 S('n10',`${M('(6x² − x + 3) − (2x² + 4x − 8)')}`,[11,-5,4],'4x² − 5x + 11',{hint:'= 6x² − x + 3 − 2x² − 4x + 8',traps:[[[-5,3,4],'Flip every sign: −(+4x) = −4x and −(−8) = +8.']]}),
 S('n11',`Extra practice, adding: ${M('(3 + 4x + 2x²) + (5x² − 9x − 1)')}`,[2,-5,7],'7x² − 5x + 2',{hint:'Match colors, then write x² first: x²: 2 + 5. x: 4 − 9. numbers: 3 − 1.'})
]},

/* ---------- PART 2: Q3 ---------- */
{id:'part2',title:'Part 2',short:'Q3',name:'Q3: Which could it be?',items:[
 ST('The two numbers must multiply to <b>+16</b>. Their sum is b, which must be <b>positive</b>.'),
 {t:'learn',title:'x² + bx + 16, where b is positive',html:`${BOX(['x','−16'],['x','−1'],['x²','−16x','−x','16'],['','a','a','b'])}<div class="work">last: (−1)(−16) = <b>16</b> ✓<br>middle: −1 + (−16) = <b>−17</b> &nbsp;negative ✗</div><p style="text-align:center">Need: last number <b>+16</b> AND middle number <b>positive</b>.</p>`},
 {id:'h1',t:'table',q:'Multiply out each choice. Find the last number and b.',cols:['Choice','Last (multiply)','b (add)'],rows:[[M('(x + 4)(x − 4)'),{w:64},{w:64}],[M('(x + 4)(x + 4)'),{w:64},{w:64}],[M('(x + 2)(x + 8)'),{w:64},{w:64}],[M('(x − 2)(x + 8)'),{w:64},{w:64}],[M('(x + 16)(x + 1)'),{w:64},{w:64}]],
  check:v=>{const k=[-16,0,16,8,16,10,-16,6,16,17];if(v.filter(x=>String(x??'').trim()).length<10)return{ok:false,msg:'Fill in every box.',blank:true};const marks=k.map((x,i)=>{const g=rnum(v[i]);return g!==null&&Math.abs(g-x)<1e-9});return marks.every(Boolean)?{ok:true,msg:'All right!'}:{ok:false,marks,msg:'The red boxes are not right yet. Last: multiply the numbers. b: add them.'}},
  hint:'(x + 4)(x − 4): last = 4 · (−4), b = 4 + (−4).',show:'−16, 0 · 16, 8 · 16, 10 · −16, 6 · 16, 17'},
 {id:'h2',t:'multi',q:`<span class="parttag">Q3</span> Select <b>all</b> that could equal ${M('x² + bx + 16')} where b is positive.`,opts:[M('(x + 4)(x − 4)'),M('(x + 4)(x + 4)'),M('(x + 2)(x + 8)'),M('(x − 2)(x + 8)'),M('(x + 16)(x + 1)')],key:[1,2,4],hint:'Use your table. Last must be +16 and b must be positive.',why:'(x + 4)(x + 4) = x² + 8x + 16, (x + 2)(x + 8) = x² + 10x + 16, (x + 16)(x + 1) = x² + 17x + 16.'}
]},

/* ---------- WRAP-UP ---------- */
{id:'wrap',title:'Wrap-up',short:'W',name:'How did it go?',items:[
 {id:'w1',t:'scale',q:'How well can you do each one now? (1 = not yet, 4 = I could teach it)',items:['Count solutions from a graph or Desmos.','Factor (and spot “cannot be done”).','Solve by factoring or square roots.','Add and subtract polynomials (flip every sign!).']},
 {id:'w2',t:'text',opt:true,q:'What is one question you still have?'}
]}
];

window.LESSON={id:'U8REV',title:'Quadratic Equations Review',sub:'Math 1 · Unit 8',sections:SECTIONS};
})();
