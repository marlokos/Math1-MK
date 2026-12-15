/* =====================================================================
   Unit 7: Introduction to Factoring (self-guided)
   Sequence: 1) GCF  2) Factoring 4 terms by grouping
             3) Two numbers that multiply to one number and add to another
             4) Factoring 3 terms with the a·c method
   All student-facing content lives in this file, one block per part.
   Polynomials are written as coefficient lists [c, b, a] for a·x² + b·x + c.
   Item types are the same as the other self-guided lessons, plus:
     expr    : typed factored answer, checked by multiplying it back out
     diamond : two numbers that multiply to the top and add to the bottom
   ===================================================================== */
(function(){
const U=window.U5;
const {factorCheck,diamondCheck,num,parse,poly,pstr}=U;
const M=t=>`<span class="m">${t}</span>`;

/* builders */
const E=(id,q,target,show,more={})=>Object.assign({id,t:'expr',q,check:factorCheck(target,more.opts||{}),show,ph:more.ph||'type the factored form'},more);
const D=(id,prod,sum,q,more={})=>Object.assign({id,t:'diamond',prod,sum,q:q||`Find two numbers that multiply to <b>${prod}</b> and add to <b>${sum}</b>.`,check:diamondCheck(prod,sum)},more);
const K=t=>({k:t});
const MC7=(id,q,opts,key,msgs,more={})=>Object.assign({id,t:'mc',q,opts,key,msgs},more);
const AR=(id,q,area,more={})=>{const outs=Array.isArray(area.outer)?area.outer:[area.outer],n=area.inner.length;
  const slots=[...area.inner];outs.forEach((o,r)=>{slots.push(o);slots.push(...area.cells.slice(r*n,r*n+n))});
  const ins=slots.filter(x=>typeof x!=='string');
  const plainS=x=>typeof x==='string'?x.replace(/<[^>]+>/g,''):x.k.replace(/\^2/g,'²').replace(/-/g,'−');
  return Object.assign({id,t:'area',q,area,keys:ins.map(o=>poly(parse(o.k))),show:'Top: '+area.inner.map(plainS).join(', ')+' · Side: '+outs.map(plainS).join(', ')+' · Boxes: '+area.cells.map(plainS).join(', ')},more)};
const TERMS=ts=>`<div class="terms4">${ts.map(t=>`<span class="t">${t}</span>`).join('')}</div>`;
const SPLIT=(a,b)=>`<div class="split4"><div class="g g1"><small>Group 1</small><span class="t">${a[0]}</span><span class="t">${a[1]}</span></div><b class="plus">+</b><div class="g g2"><small>Group 2</small><span class="t">${b[0]}</span><span class="t">${b[1]}</span></div></div>`;
const pairCheck=(prod,sum,i=0)=>v=>{const a=num(v[i]),b=num(v[i+1]);if(a===null||b===null)return{ok:false,msg:'Fill in both numbers.',blank:true};
  return Math.abs(a*b-prod)<1e-9&&Math.abs(a+b-sum)<1e-9?{ok:true,msg:`Yes: ${a} × ${b} = ${prod} and ${a} + ${b} = ${sum}.`}:{ok:false,msg:`Use the two numbers from the puzzle: they multiply to ${prod} and add to ${sum}.`}};
const abcCheck=(a,b,c)=>v=>{const n=v.map(num);const ac=a*c;
  if(n[0]===a&&n[1]===b&&n[2]===c&&n[3]===ac)return{ok:true,msg:`Right: a·c = ${a} × ${c} = ${ac}.`};
  if(n[0]===a&&n[1]===b&&n[2]===c)return{ok:false,msg:`a, b and c are right. Now multiply a × c.`};
  return{ok:false,msg:'a is the number in front of x², b is the number in front of x, c is the number alone. Keep the signs!'}};

/* worked example shown inside a step card (kept out of q.q so saved answers stay valid) */
const EX=(step,prob,html)=>`<div class="exh">Example, ${step}: ${M(prob)}</div><div class="work">${html}</div>`;
const STD=`<div class="tip std"><b>Remember:</b> the standard form of a quadratic is ${M('ax² + bx + c')}.<br><b>a</b> is the number in front of x², <b>b</b> is the number in front of x, and <b>c</b> is the number alone. Keep the signs!</div>`;
const XS=(n,title,html)=>`<div class="exstep"><div class="exh"><span class="sn">Step ${n}</span>${title}</div><div class="work">${html}</div></div>`;
const N2=t=>`<span class="note2">${t}</span>`;

/* pictures for Part 6 (x² + bx + c) */
const DIA=(t,b,l,r)=>`<span class="dmini"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M10 10L90 90M90 10L10 90" stroke="currentColor" stroke-width="3"/></svg><span class="t">${t}</span><span class="b">${b}</span><span class="l">${l}</span><span class="r">${r}</span></span>`;
const BOX2=(top,side,cells,tint)=>{const n=top.length;return `<div class="scroll"><table class="area area2"><tr><td class="corner">×</td>${top.map(x=>`<th class="top">${x}</th>`).join('')}</tr>${side.map((s,r)=>`<tr><th class="side">${s}</th>${cells.slice(r*n,r*n+n).map((c,j)=>`<td class="cell${tint&&tint[r*n+j]?' t'+tint[r*n+j]:''}">${c}</td>`).join('')}</tr>`).join('')}</table></div>`};
const ARROWS=(f,s)=>`<div class="arrow2"><div class="big">${f}</div><div><div class="lab fw">distribute →</div><div style="font:700 26px var(--f-ui);color:var(--muted)">⇄</div><div class="lab bw">← factor</div></div><div class="big">${s}</div></div>`;
const TINT=['','a','a','b'];

/* pictures */
const AREA=`<div class="scroll"><table class="tbl" style="margin:8px auto"><tr><th>×</th><th>x</th><th>+ 2</th></tr><tr><th>3x</th><td>3x²</td><td>6x</td></tr></table></div>`;
const DIAMOND_EX=`<div class="diamond" style="width:200px;height:200px"><svg viewBox="0 0 240 240" aria-hidden="true"><path d="M20 20L220 220M220 20L20 220" stroke="currentColor" stroke-width="3"/></svg><div class="dtop"><small>multiply to</small><b>12</b></div><div class="dbot"><small>add to</small><b>7</b></div><div style="position:absolute;left:0;top:50%;transform:translateY(-50%);font:700 22px var(--f-ui);background:var(--paper);padding:4px 10px;border-radius:8px;color:var(--blue-ink)">3</div><div style="position:absolute;right:0;top:50%;transform:translateY(-50%);font:700 22px var(--f-ui);background:var(--paper);padding:4px 10px;border-radius:8px;color:var(--blue-ink)">4</div></div>`;
const FLOW=`<ol class="steps-list"><li><b>Always first:</b> is there a GCF? Factor it out.</li><li><b>4 terms?</b> Factor by grouping.</li><li><b>3 terms (ax² + bx + c)?</b> Find two numbers that multiply to a·c and add to b. Split the middle term, then group.</li><li><b>Check</b> by multiplying your factors back out.</li></ol>`;

/* ===================================================================== */
const SECTIONS=[

/* ---------- START ---------- */
{id:'start',title:'Start here',short:'S',items:[
 {t:'learn',title:'What you will learn today',html:`<ul class="goals"><li>See factoring as distributing <b>backward</b>.</li><li>Find and factor out the <b>greatest common factor (GCF)</b>.</li><li>Factor <b>4 terms</b> by <b>grouping</b>.</li><li>Find <b>two numbers</b> that multiply to one number and add to another.</li><li>Factor <b>3 terms</b> like ${M('x² + 5x + 6')} into <b>two binomials</b> by reversing distribution.</li><li>Factor <b>3 terms</b> (like ${M('2x² + 7x + 3')}) with the <b>a·c method</b>.</li></ul>
 <h3>How this works</h3><ol class="how"><li>Read each <span class="tagl learn">Learn</span> box first. It shows you how with an example.</li><li>Answer one step at a time, then press <b>Check</b>.</li><li>Stuck? Press <b>Hint</b>. After two tries you can press <b>Show me</b>.</li><li>Your work saves by itself. Use the same first name if you come back.</li></ol>
 <h3>Typing math</h3><p>Use the buttons under the answer box, or type: <b>x^2</b> for x², parentheses for groups, and <b>-</b> for minus. Examples: <code>3x(x+2)</code> and <code>(x-4)(2x+1)</code>.</p>`},
 {id:'s1',t:'expr',q:`Practice typing. Type ${M('x² + 3x')} in the box (use the <b>x²</b> button or type x^2).`,ph:'x^2 + 3x',check:v=>{try{return pstr(poly(parse(v)))==='x² + 3x'?{ok:true,msg:'Perfect. You are ready.'}:{ok:false,msg:'The box reads that as '+pstr(poly(parse(v)))+'. Try again.'}}catch(e){return{ok:false,msg:'Type x^2 + 3x, or press the x² button, then + 3x.'}}},show:'x^2 + 3x'}
]},

/* ---------- PART 1: MULTIPLY <-> FACTOR ---------- */
{id:'mult',title:'Part 1',short:'M',name:'Multiply ↔ Factor',items:[
 {t:'learn',title:'The box method',html:`<p>To distribute, multiply the <b>side</b> by each <b>top</b> term. Each answer goes in its box.</p>${AREA}<div class="work">3x(x + 2) = 3x² + 6x</div>`},
 AR('m1',`Fill in the boxes for ${M('2(x + 5)')}.`,{inner:['x','+5'],outer:'2',cells:[K('2x'),K('10')]},{tip:'Box 1: 2 · x. Box 2: 2 · 5.',good:'2 · x = 2x and 2 · 5 = 10.'}),
 {id:'m2',t:'mc',q:`So ${M('2(x + 5)')} = ?`,opts:['2x + 10','2x + 5','x + 10','7x'],key:0,msgs:['Add up the boxes: 2x + 10.','The 2 multiplies the 5 too. Look at your second box.','The 2 multiplies the x too. Look at your first box.','2x and 10 are not like terms, so they can’t combine.']},
 AR('m3',`Fill in the boxes for ${M('3(x − 4)')}. Keep the minus sign!`,{inner:['x','−4'],outer:'3',cells:[K('3x'),K('-12')]},{tip:'3 · x = ? and 3 · (−4) = ?'}),
 AR('m4',`Fill in the boxes for ${M('x(x + 6)')}.`,{inner:['x','+6'],outer:'x',cells:[K('x^2'),K('6x')]},{tip:'x · x = x². Type x^2 or use x².'}),
 AR('m5',`Fill in the boxes for ${M('2x(x + 3)')}.`,{inner:['x','+3'],outer:'2x',cells:[K('2x^2'),K('6x')]},{tip:'2x · x = 2x². 2x · 3 = ?'}),
 {id:'m6',t:'mc',q:`So ${M('2x(x + 3)')} = ?`,opts:['2x² + 6x','2x² + 3','2x + 6x','3x² + 6x'],key:0,msgs:['Add up the boxes.','2x times 3 is 6x, not 3.','2x times x is 2x², not 2x.','2x times x is 2x². The 2 stays.']},
 {id:'m7',t:'fill',q:`No box this time. Distribute ${M('4x(2x − 1)')}.`,parts:['4x(2x − 1) =',{n:true,w:56},'x² −',{n:true,w:56},'x'],key:[8,4],tip:'4x · 2x = ? and 4x · 1 = ?'},
 {t:'learn',title:'Now go backward',html:`<p><b>Factoring</b> undoes distributing. The answers are already in the boxes. You find what was multiplied.</p><div class="work">2(x + 5) &nbsp;→ multiply →&nbsp; 2x + 10<br>2x + 10 &nbsp;→ factor →&nbsp; 2(x + 5)</div>`},
 AR('m8',`${M('2x + 10')} is in the boxes. The side is 2. What goes on top?`,{inner:[K('x'),K('5')],outer:'2',cells:['2x','10']},{tip:'2 times what = 2x? 2 times what = 10?',good:'2 · x = 2x and 2 · 5 = 10. So 2x + 10 = 2(x + 5).'}),
 {id:'m9',t:'mc',q:`So ${M('2x + 10')} factors as…`,opts:['2(x + 5)','2(x + 10)','2x(5)','x(2 + 10)'],key:0,msgs:['Use your top row: (x + 5).','Check: 2(x + 10) = 2x + 20, not 2x + 10.','2x · 5 = 10x, not 2x + 10.','Check: x(2 + 10) = 12x.']},
 AR('m10',`Factor ${M('3x − 12')}. The side is 3.`,{inner:[K('x'),K('-4')],outer:'3',cells:['3x','−12']},{tip:'3 times what = −12? The sign matters.'}),
 AR('m11',`Factor ${M('x² + 6x')}. The side is x.`,{inner:[K('x'),K('6')],outer:'x',cells:['x²','6x']},{tip:'x times what = x²? x times what = 6x?'}),
 AR('m12',`Factor ${M('2x² + 6x')}. The side is 2x.`,{inner:[K('x'),K('3')],outer:'2x',cells:['2x²','6x']},{tip:'2x times what = 2x²? 2x times what = 6x?'}),
 {id:'m13',t:'fill',q:`No box. Factor ${M('8x² − 4x')}.`,parts:['8x² − 4x = 4x(',{n:true,w:56},'x −',{n:true,w:56},')'],key:[2,1],tip:'4x times what = 8x²? 4x times what = 4x?'},
 {id:'m14',t:'mc',q:`Check by multiplying. Is ${M('2(x + 6)')} the factored form of ${M('2x + 6')}?`,opts:['Yes','No'],key:1,msgs:['Multiply it out: 2(x + 6) = 2x + 12. That isn’t 2x + 6.','Right. 2(x + 6) = 2x + 12. The correct factored form is 2(x + 3).']},
 {id:'m15',t:'mc',q:`Which is the factored form of ${M('5x + 15')}?`,opts:['5(x + 15)','5(x + 3)','5x(3)','x(5 + 15)'],key:1,msgs:['Check: 5(x + 15) = 5x + 75.','5(x + 3) = 5x + 15.','5x · 3 = 15x.','x(5 + 15) = 20x.']}
]},

/* ---------- PART 2: FINDING THE GCF ---------- */
{id:'gfind',title:'Part 2',short:'F',name:'Finding the GCF',items:[
 {t:'learn',title:'Greatest common factor',html:`<p>The <b>GCF</b> is the <b>biggest</b> thing that divides into every term.</p>`},
 {id:'f1',t:'multi',q:'Which numbers divide into <b>both</b> 12 and 18? Pick all of them.',opts:['1','2','3','4','6','9','12','18'],key:[0,1,2,4],hint:'Try each one. Does it go into 12 evenly? Into 18?',why:'1, 2, 3 and 6 divide both. 4 and 12 don’t go into 18. 9 and 18 don’t go into 12.'},
 {id:'f2',t:'mc',q:'So the <b>greatest</b> common factor of 12 and 18 is…',opts:['2','3','6','36'],key:2,msgs:['2 works, but there is a bigger one.','3 works, but there is a bigger one.','6 is the biggest number that divides both.','36 is a multiple, not a factor. 36 doesn’t go into 12.']},
 {id:'f3',t:'mc',q:'GCF of 8 and 12?',opts:['2','4','8','24'],key:1,msgs:['2 works, but there is a bigger one.','4 × 2 = 8 and 4 × 3 = 12.','8 doesn’t go into 12 evenly.','24 is a multiple, not a factor.']},
 {id:'f4',t:'table',q:'Find the GCF of each pair.',cols:['Numbers','GCF'],rows:[['6 and 9',{w:70}],['10 and 15',{w:70}],['14 and 21',{w:70}],['16 and 24',{w:70}],['6, 12 and 18',{w:70}]],
  check:v=>{const k=[3,5,7,8,6];const marks=k.map((x,i)=>U.near(num(v[i]),x));return marks.every(Boolean)?{ok:true,msg:'All five are right.'}:{ok:false,marks,msg:'The red boxes are not right yet. Try the biggest number that divides all of them.'}},
  hint:'Start with the smaller number. Does it go into the bigger one? If not, try smaller numbers.',show:'3, 5, 7, 8, 6'},
 {t:'learn',title:'GCF of the x’s',html:`<div class="work">x³ = x · x · x<br>x² = x · x<br>They share <b>x · x = x²</b></div><p>Use the <b>smaller</b> power. If a term has <b>no x</b>, the GCF has no x.</p>`},
 {id:'f5',t:'mc',q:`GCF of ${M('x³')} and ${M('x²')}?`,opts:['x','x²','x³','x⁵'],key:1,msgs:['x works, but they share more: x · x.','They both have at least x · x = x².','x³ doesn’t go into x². Use the smaller power.','x⁵ is what you get by multiplying them. The GCF divides them.']},
 {id:'f6',t:'mc',q:`GCF of ${M('x²')} and ${M('x')}?`,opts:['no x','x','x²'],key:1,msgs:['Both have an x, so the GCF has one.','The smaller power is x.','x² doesn’t go into x. Use the smaller power.']},
 {id:'f7',t:'mc',q:`GCF of ${M('x²')} and ${M('5')}?`,opts:['no x','x','x²'],key:0,msgs:['5 has no x, so the GCF has no x.','5 has no x in it, so x can’t divide it.','5 has no x in it.']},
 {id:'f8',t:'mc',q:`GCF of ${M('x⁴')} and ${M('x²')}?`,opts:['x','x²','x⁴','x⁶'],key:1,msgs:['They share more than one x.','The smaller power is x².','x⁴ doesn’t go into x².','x⁶ is what you get by multiplying them.']},
 {t:'learn',title:'Put them together',html:`<div class="work">6x² and 9x<br>numbers: GCF of 6 and 9 → <b>3</b><br>x’s: x² and x → <b>x</b><br>GCF = <b>3x</b></div>`},
 {id:'f9',t:'fill',q:`GCF of ${M('4x²')} and ${M('6x')}`,parts:['<b>Number part:</b>',{n:true,w:56},'\n','<b>x part:</b>',['no x','x','x²']],key:[2,'x'],tip:'GCF of 4 and 6, then the smaller power of x.'},
 {id:'f10',t:'fill',q:`GCF of ${M('10x²')} and ${M('5x')}`,parts:['<b>Number part:</b>',{n:true,w:56},'\n','<b>x part:</b>',['no x','x','x²']],key:[5,'x']},
 {id:'f11',t:'fill',q:`GCF of ${M('9x²')} and ${M('12')}`,parts:['<b>Number part:</b>',{n:true,w:56},'\n','<b>x part:</b>',['no x','x','x²']],key:[3,'no x'],tip:'12 has no x.'},
 {id:'f12',t:'fill',q:`GCF of ${M('12x³')} and ${M('8x²')}`,parts:['<b>Number part:</b>',{n:true,w:56},'\n','<b>x part:</b>',['no x','x','x²','x³']],key:[4,'x²']},
 {id:'f13',t:'fill',q:`GCF of every term in ${M('14x² − 21x')}`,parts:['<b>Number part:</b>',{n:true,w:56},'\n','<b>x part:</b>',['no x','x','x²']],key:[7,'x'],tip:'Ignore the minus sign when you find the GCF.'},
 {id:'f14',t:'fill',q:`GCF of every term in ${M('6x² + 9x + 3')}`,parts:['<b>Number part:</b>',{n:true,w:56},'\n','<b>x part:</b>',['no x','x','x²']],key:[3,'no x'],tip:'The last term, 3, has no x.'},
 {id:'f15',t:'fill',q:`GCF of every term in ${M('15x² + 10x')}`,parts:['<b>Number part:</b>',{n:true,w:56},'\n','<b>x part:</b>',['no x','x','x²']],key:[5,'x']},
 {id:'f16',t:'mc',q:`Maya says the GCF of ${M('8x²')} and ${M('12x')} is ${M('2x')}. Is she right?`,opts:['Yes','No, it is 4x','No, it is 4x²','No, it is 2x²'],key:1,msgs:['2x divides both, but it isn’t the greatest. Is there a bigger number?','4 is the biggest number that divides 8 and 12, and the smaller power is x.','4x² doesn’t go into 12x. Use the smaller power of x.','2x² doesn’t go into 12x, and 4 is bigger than 2.']}
]},

/* ---------- PART 3: FACTOR OUT THE GCF ---------- */
{id:'gcf',title:'Part 3',short:'G',name:'Factor out the GCF',items:[
 {t:'learn',title:'Factor out the GCF in 3 steps',html:`<ol class="steps-list"><li>Find the GCF. It goes on the <b>side</b> of the box.</li><li>Divide each term by the GCF. The answers go on <b>top</b>.</li><li>Write GCF( top ).</li></ol>`},
 {t:'story',html:`<h2>Problem 1: ${M('6x² + 9x')}</h2>`},
 {id:'g1',t:'fill',q:'Step 1: find the GCF.',parts:['<b>Number part:</b>',{n:true,w:56},'\n','<b>x part:</b>',['no x','x','x²']],key:[3,'x'],good:'The GCF is 3x.',tip:'GCF of 6 and 9, then the smaller power of x.'},
 AR('g2','Step 2: the GCF, 3x, goes on the side. What goes on top?',{inner:[K('2x'),K('3')],outer:'3x',cells:['6x²','9x']},{tip:'3x times what = 6x²? 3x times what = 9x?'}),
 E('g3','Step 3: write the factored form: GCF( top ).',[0,9,6],'3x(2x + 3)',{opts:{gcf:true},hint:'Side outside, top inside: 3x(2x + 3).'}),
 {t:'story',html:`<h2>Problem 2: ${M('8x² + 12x')}</h2>`},
 {id:'g4',t:'fill',q:'Step 1: find the GCF.',parts:['<b>Number part:</b>',{n:true,w:56},'\n','<b>x part:</b>',['no x','x','x²']],key:[4,'x'],good:'The GCF is 4x.'},
 AR('g5','Step 2: what goes on top?',{inner:[K('2x'),K('3')],outer:'4x',cells:['8x²','12x']},{tip:'4x times what = 8x²? 4x times what = 12x?'}),
 E('g6','Step 3: write the factored form.',[0,12,8],'4x(2x + 3)',{opts:{gcf:true}}),
 {t:'story',html:`<h2>Problem 3: ${M('4x² + 8x + 12')}</h2><p>Three terms means three boxes.</p>`},
 {id:'g7',t:'fill',q:'Step 1: find the GCF.',parts:['<b>Number part:</b>',{n:true,w:56},'\n','<b>x part:</b>',['no x','x','x²']],key:[4,'no x'],good:'The GCF is 4 (12 has no x).',tip:'12 has no x.'},
 AR('g8','Step 2: what goes on top?',{inner:[K('x^2'),K('2x'),K('3')],outer:'4',cells:['4x²','8x','12']},{tip:'4 times what = 4x²? 4 times what = 8x? 4 times what = 12?'}),
 E('g9','Step 3: write the factored form.',[12,8,4],'4(x² + 2x + 3)',{opts:{gcf:true}}),
 {t:'story',html:`<h2>Problem 4: ${M('10x² − 15x')}</h2><p>No box this time. Do the steps in your head.</p>`},
 {id:'g10',t:'fill',q:'Step 1: find the GCF.',parts:['<b>Number part:</b>',{n:true,w:56},'\n','<b>x part:</b>',['no x','x','x²']],key:[5,'x'],good:'The GCF is 5x.'},
 E('g11','Steps 2 and 3: divide each term by 5x and write the factored form.',[0,-15,10],'5x(2x − 3)',{opts:{gcf:true},hint:'10x² ÷ 5x = 2x and 15x ÷ 5x = 3. Keep the minus.'}),
 {id:'g12',t:'mc',q:`Which shows ${M('12x² + 8x')} with the <b>greatest</b> common factor taken out?`,opts:['2x(6x + 4)','4(3x² + 2x)','4x(3x + 2)','x(12x + 8)'],key:2,msgs:['6x and 4 still share a 2. Not the greatest.','3x² and 2x still share an x. Not the greatest.','Nothing more can come out of (3x + 2).','12x and 8 still share a 4. Not the greatest.']},
 {t:'story',html:`<h2>On your own</h2><p>Find the GCF, divide, and write the factored form. The checker will tell you if anything can still come out.</p>`},
 E('g13',`Factor ${M('7x² + 21x')}.`,[0,21,7],'7x(x + 3)',{opts:{gcf:true}}),
 E('g14',`Factor ${M('x² − 7x')}.`,[0,-7,1],'x(x − 7)',{opts:{gcf:true},hint:'1 and 7 only share 1, so the GCF is just x.'}),
 E('g15',`Factor ${M('6x² − 4x')}.`,[0,-4,6],'2x(3x − 2)',{opts:{gcf:true}}),
 E('g16',`Factor ${M('9x² + 6x')}.`,[0,6,9],'3x(3x + 2)',{opts:{gcf:true}}),
 E('g17',`Factor ${M('12x² + 18x')}.`,[0,18,12],'6x(2x + 3)',{opts:{gcf:true},hint:'The GCF of 12 and 18 is 6.'}),
 E('g18',`Factor ${M('5x² + 20x − 10')}.`,[-10,20,5],'5(x² + 4x − 2)',{opts:{gcf:true},hint:'−10 has no x, so the GCF is only a number.'}),
 E('g19',`Factor ${M('6x² + 18x + 24')}.`,[24,18,6],'6(x² + 3x + 4)',{opts:{gcf:true}}),
 E('g20',`Factor ${M('16x² − 24x')}.`,[0,-24,16],'8x(2x − 3)',{opts:{gcf:true},hint:'The GCF of 16 and 24 is 8.'})
]},

/* ---------- PART 4: GROUPING ---------- */
{id:'group',title:'Part 4',short:'R',name:'Factor by Grouping',items:[
 {t:'learn',title:'A group can be the common factor',html:`<p>Both parts below have <b>(x + 2)</b>. Think: 3 apples + x apples = (3 + x) apples.</p><div class="work">3<b class="hl">(x + 2)</b> + x<b class="hl">(x + 2)</b> = <b class="hl">(x + 2)</b>(3 + x)</div>`},
 {id:'k1',t:'mc',q:`What do ${M('5(x + 4)')} and ${M('x(x + 4)')} both have?`,opts:['5','x','(x + 4)','5x'],key:2,msgs:['Only the first part has a 5.','Only the second part has an x out front.','Both parts have (x + 4).','5x isn’t in either part.']},
 {id:'k2',t:'mc',q:`Take ${M('(x + 4)')} out of ${M('5(x + 4) + x(x + 4)')}. What is left?`,opts:['(5 + x)','(5x)','(x + 4)','5'],key:0,msgs:['From the first part 5 is left, from the second x is left: (5 + x).','The 5 and the x are added, not multiplied.','(x + 4) is what you took out.','Don’t forget the x from the second part.']},
 {id:'k3',t:'mc',q:`So ${M('5(x + 4) + x(x + 4)')} = ?`,opts:['(x + 4)(x + 5)','(x + 4)(5x)','(x + 4)²','5x(x + 4)'],key:0,msgs:['(5 + x) is the same as (x + 5).','5 and x are added, so it is (x + 5), not 5x.','Only one (x + 4) comes out. What’s left is (x + 5).','5 and x are added, not multiplied.']},
 {t:'learn',title:'What goes in the second parentheses?',html:`<p>Look at what is <b>outside</b> the matching parentheses. Those terms, with their signs, make the second factor.</p>
 <div class="work"><span class="out">x</span><span class="ingrp">(x + 2)</span> + <span class="out">+ 3</span><span class="ingrp">(x + 2)</span></div>
 <div class="scroll"><table class="area" style="margin:10px auto"><tr><td class="corner">×</td><th class="top"><span class="ingrp">(x + 2)</span></th></tr><tr><th class="side"><span class="out">x</span></th><td class="cell">x(x + 2)</td></tr><tr><th class="side"><span class="out">+ 3</span></th><td class="cell">3(x + 2)</td></tr></table></div>
 <div class="work">= <span class="ingrp">(x + 2)</span>(<span class="out">x</span> <span class="out">+ 3</span>)</div><p class="tip">Read the side of the box top to bottom: <b>(x + 3)</b>. Keep each sign: a minus in front stays a minus.</p>`},
 {id:'kb1',t:'fill',q:`In ${M('x(x + 2) + 3(x + 2)')}, what is <b>outside</b> the parentheses?`,parts:['First outside term:',['x','3','x + 2'],'\n','Second outside term:',['+3','−3','x','x + 2']],key:['x','+3'],tip:'Cover up each (x + 2). What is left in front of it?'},
 {id:'kb2',t:'mc',q:`So the second factor is…`,opts:['(x + 3)','(3x)','(x + 2)','(x + 5)'],key:0,msgs:['The outside terms x and +3 go together: (x + 3).','x and 3 are added, not multiplied.','(x + 2) is the matching group, not the outside terms.','Don’t add the 2. Only use the outside terms.']},
 {id:'kb3',t:'fill',q:`Now one with a minus: ${M('2x(x − 3) − 7(x − 3)')}. What is outside?`,parts:['First outside term:',['2x','−3','x − 3'],'\n','Second outside term:',['+7','−7','−3']],key:['2x','−7'],tip:'The minus in front of the 7 belongs to the 7.'},
 {id:'kb4',t:'mc',q:`So ${M('2x(x − 3) − 7(x − 3)')} = (x − 3)( ? )`,opts:['(2x − 7)','(2x + 7)','(2x − 3)','(−14x)'],key:0,msgs:['Keep the minus: 2x − 7.','The 7 has a minus in front of it, so it is −7.','−3 is inside the group. Use the outside terms.','2x and −7 are added, not multiplied.']},
 {t:'story',html:`<h2>Quick practice: find the second factor</h2><p>Look outside the matching parentheses each time.</p>`},
 {id:'kb5',t:'mc',q:`${M('x(x + 5) + 4(x + 5)')} = (x + 5)( ? )`,opts:['(x + 4)','(4x)','(x + 5)','(x + 9)'],key:0,msgs:['Outside: x and +4.','x and 4 are added, not multiplied.','That’s the matching group.','Don’t add the 5. Only use the outside terms.']},
 {id:'kb6',t:'mc',q:`${M('x(x + 6) − 5(x + 6)')} = (x + 6)( ? )`,opts:['(x + 5)','(x − 5)','(x − 6)','(−5x)'],key:1,msgs:['Look at the sign in front of the 5.','Outside: x and −5.','The 6 is inside the group. Use the outside terms.','x and −5 are added, not multiplied.']},
 {id:'kb7',t:'mc',q:`${M('3x(x − 1) + 2(x − 1)')} = (x − 1)( ? )`,opts:['(3x + 2)','(3x − 1)','(5x)','(3x − 2)'],key:0,msgs:['Outside: 3x and +2.','−1 is inside the group.','3x and 2 are not like terms, so they can’t combine to 5x.','The 2 has a plus in front of it.']},
 {id:'kb8',t:'mc',q:`${M('2x(x + 4) − 1(x + 4)')} = (x + 4)( ? )`,opts:['(2x + 1)','(2x − 1)','(2x + 4)','(x)'],key:1,msgs:['The 1 has a minus in front of it.','Outside: 2x and −1.','The 4 is inside the group.','2x − 1 is not the same as x. Keep both outside terms.']},
 {id:'kb9',t:'mc',q:`${M('4x(2x − 3) + 3(2x − 3)')} = (2x − 3)( ? )`,opts:['(4x + 3)','(4x − 3)','(2x + 3)','(7x)'],key:0,msgs:['Outside: 4x and +3.','The 3 outside has a plus in front of it.','Use the outside terms: 4x and +3.','4x and 3 are not like terms.']},
 E('kb10',`Type the whole factored form: ${M('x(x + 7) − 2(x + 7)')}`,[-14,5,1],'(x + 7)(x − 2)',{opts:{equalOnly:true},hint:'Matching group: (x + 7). Outside terms: x and −2.'}),
 E('k4',`Your turn. Factor out the common group: ${M('2x(x − 3) − 7(x − 3)')}`,[21,-13,2],'(x − 3)(2x − 7)',{opts:{equalOnly:true},hint:'Take out (x − 3). What is left from each part? 2x and −7.'}),

 {t:'learn',title:'Factoring 4 terms by grouping',html:`<p><b>4 terms</b> split into <b>2 terms + 2 terms</b>:</p>${TERMS(['x²','+ 2x','+ 3x','+ 6'])}<div class="arrowdown">↓ first two terms, last two terms</div>${SPLIT(['x²','+ 2x'],['+ 3x','+ 6'])}<ol class="steps-list"><li>Split the 4 terms into <b>2 terms + 2 terms</b>: the first two, then the last two.</li><li>Take the <b>GCF out of each group</b>.</li><li>The parentheses should <b>match</b>.</li><li>Take out the matching group.</li></ol>`},
 {id:'kg1',t:'mc',q:`Which shows ${M('x² + 5x + 2x + 10')} split into <b>2 terms + 2 terms</b>?`,opts:['(x² + 5x) + (2x + 10)','(x²) + (5x + 2x + 10)','(x² + 5x + 2x) + (10)','(x² + 10) + (5x + 2x)'],key:0,msgs:['First two terms, then last two terms.','That’s 1 term + 3 terms. Each group needs 2 terms.','That’s 3 terms + 1 term. Each group needs 2 terms.','Keep the terms in order: the first two, then the last two.']},
 {id:'kg2',t:'mc',q:`Split ${M('x² + 3x − 2x − 6')} into <b>2 terms + 2 terms</b>. Keep each sign with its term.`,opts:['(x² + 3x) + (−2x − 6)','(x² + 3x) + (2x − 6)','(x² + 3x − 2x) + (−6)','(x²) + (3x − 2x − 6)'],key:0,msgs:['The minus sign stays with the 2x: (−2x − 6).','The 2x has a minus in front of it. Keep it: −2x.','That’s 3 terms + 1 term.','That’s 1 term + 3 terms.']},
 {t:'story',html:`<h2>Problem 1: ${M('x² + 2x + 3x + 6')}</h2>${SPLIT(['x²','+ 2x'],['+ 3x','+ 6'])}`},
 {id:'k5',t:'mc',q:'Step 1: which two terms make the <b>first group</b>?',opts:['x² + 2x','x² + 6','2x + 3x'],key:0,msgs:['The first two terms go together.','Group the first two terms, then the last two.','Group the first two terms, then the last two.']},
 {id:'k6',t:'mc',q:`Step 2: what is the GCF of the first group, ${M('x² + 2x')}?`,opts:['x','2','2x','x²'],key:0,msgs:['Both terms have an x. 1 and 2 only share 1.','x² has no 2 in front.','x² has no 2 in front, so 2x doesn’t go into it.','x² doesn’t go into 2x.']},
 {id:'k7',t:'fill',q:'Take out the x.',parts:['x² + 2x = x( x +',{n:true,w:56},')'],key:[2],tip:'x times what = 2x?'},
 {id:'k8',t:'mc',q:`What is the GCF of the second group, ${M('3x + 6')}?`,opts:['3','x','3x','6'],key:0,msgs:['3 divides both.','6 has no x.','6 has no x, so 3x doesn’t go into it.','6 doesn’t go into 3x.']},
 {id:'k9',t:'fill',q:'Take out the 3.',parts:['3x + 6 = 3( x +',{n:true,w:56},')'],key:[2],tip:'3 times what = 6?'},
 {id:'k10',t:'mc',q:`Step 3: now we have ${M('x(x + 2) + 3(x + 2)')}. Do the parentheses match?`,opts:['Yes, both are (x + 2)','No'],key:0,msgs:['Matching parentheses mean you are on the right track.','Look again: x(x + 2) and 3(x + 2).']},
 {id:'k11',t:'mc',q:`Step 4: take out ${M('(x + 2)')}. What is left?`,opts:['(x + 3)','(3x)','(x + 2)','(x · 3)'],key:0,msgs:['From x(x + 2) the x is left. From 3(x + 2) the 3 is left: (x + 3).','x and 3 are added, not multiplied.','That’s the group you took out.','x and 3 are added, not multiplied.']},
 E('k12',`Write ${M('x² + 2x + 3x + 6')} in factored form.`,[6,5,1],'(x + 2)(x + 3)',{hint:'The group you took out, times what was left: (x + 2)(x + 3).'}),

 {t:'story',html:`<h2>Problem 2: ${M('x² − 4x + 5x − 20')}</h2>${SPLIT(['x²','− 4x'],['+ 5x','− 20'])}`},
 {id:'k13',t:'fill',q:`First group: ${M('x² − 4x')}.`,parts:['x² − 4x =',['x','4','4x'],'( x −',{n:true,w:56},')'],key:['x',4],tip:'The GCF is x. x times what = 4x?'},
 {id:'k14',t:'fill',q:`Second group: ${M('5x − 20')}.`,parts:['5x − 20 =',['5','x','5x'],'( x −',{n:true,w:56},')'],key:['5',4],tip:'The GCF is 5. 5 times what = 20?'},
 {id:'k15',t:'mc',q:`Now we have ${M('x(x − 4) + 5(x − 4)')}. Factored form?`,opts:['(x − 4)(x + 5)','(x − 4)(5x)','(x + 5)(x + 4)','(x − 4)²'],key:0,msgs:['Take out (x − 4); x + 5 is left.','x and 5 are added, not multiplied.','Keep the minus: the group is (x − 4).','Only one (x − 4) comes out.']},

 {t:'learn',title:'When the third term is negative',html:`<p>Take out a <b>negative</b> GCF so the parentheses match.</p><div class="work">−2x − 6 = <b>−2</b>(x + 3) ✓ matches (x + 3)<br>−2x − 6 = 2(−x − 3) ✗ doesn’t match</div>`},
 {t:'story',html:`<h2>Problem 3: ${M('x² + 3x − 2x − 6')}</h2>${SPLIT(['x²','+ 3x'],['− 2x','− 6'])}`},
 {id:'k16',t:'fill',q:`First group: ${M('x² + 3x')}.`,parts:['x² + 3x = x( x +',{n:true,w:56},')'],key:[3]},
 {id:'k17',t:'mc',q:`Second group: ${M('−2x − 6')}. What should you take out so it matches ${M('(x + 3)')}?`,opts:['−2','2','x','−x'],key:0,msgs:['−2(x + 3) = −2x − 6. It matches!','2(−x − 3) doesn’t match (x + 3).','6 has no x.','6 has no x.']},
 {id:'k18',t:'fill',q:'Take out the −2.',parts:['−2x − 6 = −2( x +',{n:true,w:56},')'],key:[3],tip:'−2 times what = −6?'},
 E('k19',`Write ${M('x² + 3x − 2x − 6')} in factored form.`,[-6,1,1],'(x + 3)(x − 2)',{hint:'x(x + 3) − 2(x + 3). Take out (x + 3).'}),

 {t:'story',html:`<h2>Problem 4: ${M('3x² + 6x + 2x + 4')}</h2>${SPLIT(['3x²','+ 6x'],['+ 2x','+ 4'])}<p>Now there’s a number in front of x².</p>`},
 {id:'k20',t:'fill',q:`GCF of the first group, ${M('3x² + 6x')}`,parts:['<b>Number part:</b>',{n:true,w:56},'\n','<b>x part:</b>',['no x','x','x²']],key:[3,'x']},
 {id:'k21',t:'fill',q:'Take the GCF out of each group.',parts:['3x² + 6x = 3x( x +',{n:true,w:56},')','\n','2x + 4 = 2( x +',{n:true,w:56},')'],key:[2,2],tip:'3x times what = 6x? 2 times what = 4?'},
 E('k22',`Write ${M('3x² + 6x + 2x + 4')} in factored form.`,[4,8,3],'(x + 2)(3x + 2)',{hint:'3x(x + 2) + 2(x + 2). Take out (x + 2); 3x + 2 is left.'}),

 {t:'story',html:`<h2>Problem 5: ${M('6x² + 9x + 4x + 6')}</h2>${SPLIT(['6x²','+ 9x'],['+ 4x','+ 6'])}`},
 {id:'k23',t:'fill',q:'Take the GCF out of each group.',parts:['6x² + 9x =',{n:true,w:56},'x(',{n:true,w:56},'x +',{n:true,w:56},')','\n','4x + 6 =',{n:true,w:56},'(',{n:true,w:56},'x +',{n:true,w:56},')'],key:[3,2,3,2,2,3],tip:'GCF of 6x² + 9x is 3x. GCF of 4x + 6 is 2.'},
 E('k24',`Write ${M('6x² + 9x + 4x + 6')} in factored form.`,[6,13,6],'(2x + 3)(3x + 2)'),

 {t:'story',html:`<h2>On your own</h2><p>Split into <b>2 terms + 2 terms</b>, take out each group’s GCF, then take out the matching group.</p>`},
 E('k25',`Factor ${M('x² + 5x + 4x + 20')}.`,[20,9,1],'(x + 5)(x + 4)',{hint:'x(x + 5) + 4(x + 5).'}),
 E('k26',`Factor ${M('x² − 6x + 2x − 12')}.`,[-12,-4,1],'(x − 6)(x + 2)',{hint:'x(x − 6) + 2(x − 6).'}),
 E('k27',`Factor ${M('2x² − 8x − 3x + 12')}.`,[12,-11,2],'(x − 4)(2x − 3)',{hint:'2x(x − 4). The second group starts with a minus, so take out −3: −3(x − 4).'}),
 E('k28',`Factor ${M('2x² + 10x − x − 5')}.`,[-5,9,2],'(x + 5)(2x − 1)',{hint:'2x(x + 5). For −x − 5, take out −1: −1(x + 5).'})
]},

/* ---------- PART 3: PRODUCT-SUM PUZZLES ---------- */
{id:'puzzle',title:'Part 5',short:'D',name:'Multiply & Add Puzzles',items:[
 {t:'learn',title:'The number puzzle',html:`<div class="split"><div><p>Find <b>two numbers</b> that <b>multiply</b> to the top number and <b>add</b> to the bottom number.</p><p><b>Example:</b> multiply to 12, add to 7.</p><p>3 × 4 = 12 ✓ and 3 + 4 = 7 ✓. The numbers are <b>3 and 4</b>.</p><p><b>Strategy:</b> list the factor pairs of the top number, then check which pair adds to the bottom number.</p></div>${DIAMOND_EX}</div>`},
 {id:'d1',t:'table',q:'List the sums of the factor pairs of 12.',cols:['Factor pair of 12','Sum'],rows:[['1 and 12',{w:70}],['2 and 6',{w:70}],['3 and 4',{w:70}]],check:v=>{const k=[13,8,7];const bad=k.map((x,i)=>U.near(num(v[i]),x)?0:i+1).filter(Boolean);return bad.length?{ok:false,msg:'Add the two numbers in each row.'}:{ok:true,msg:'Right. Only 3 and 4 add to 7.'}},show:'13, 8, 7'},
 D('d2',12,7,'Use your table: find two numbers that multiply to <b>12</b> and add to <b>7</b>. Type one number on each side.',{show:'3 and 4'}),
 {t:'learn',title:'Using signs',html:`<div class="scroll"><table class="tbl signs" style="margin:6px 0"><tr><th>Multiply to</th><th>Add to</th><th>The two numbers are…</th></tr><tr><td>positive</td><td>positive</td><td>both <b>positive</b></td></tr><tr><td>positive</td><td>negative</td><td>both <b>negative</b></td></tr><tr><td>negative</td><td>either</td><td><b>one positive, one negative</b>. The bigger one has the same sign as the sum.</td></tr></table></div><div class="example"><b>Example:</b> multiply to −10, add to 3 → one positive, one negative, the bigger is positive: <b>5 and −2</b>.</div>`},
 {id:'d3',t:'mc',q:'Two numbers multiply to <b>10</b> and add to <b>−7</b>. What are their signs?',opts:['Both positive','Both negative','One positive, one negative'],key:1,hint:'Use the sign table. The product is positive and the sum is negative.',why:'A positive product means same signs. A negative sum means both are negative.'},
 D('d4',10,-7,null,{hint:'Both are negative. Which factor pair of 10 adds to 7?',show:'−2 and −5'}),
 {id:'d5',t:'mc',q:'Two numbers multiply to <b>−15</b> and add to <b>2</b>. What are their signs?',opts:['Both positive','Both negative','One positive and one negative; the bigger one is positive','One positive and one negative; the bigger one is negative'],key:2,why:'A negative product means different signs. The sum is positive, so the bigger number is positive.'},
 D('d6',-15,2,null,{hint:'Factor pairs of 15: 1 and 15, 3 and 5. Which pair has a difference of 2?',show:'5 and −3'}),
 D('d7',-24,-5,null,{hint:'One positive, one negative, the bigger one negative. Pairs of 24: 1·24, 2·12, 3·8, 4·6.',show:'−8 and 3'}),
 D('d8',36,13,null,{hint:'Both positive. Pairs of 36: 1·36, 2·18, 3·12, 4·9, 6·6.',show:'4 and 9'}),
 D('d9',-18,-3,null,{hint:'One positive, one negative, the bigger one negative. Pairs of 18: 1·18, 2·9, 3·6.',show:'−6 and 3'}),
 D('d10',24,-11,null,{hint:'Both negative. Which pair of 24 adds to 11?',show:'−3 and −8'})
]},

/* ---------- PART 6: FACTORING x² + bx + c (a = 1) ---------- */
{id:'tri',title:'Part 6',short:'T',name:'Factoring x² + bx + c',items:[
 {t:'learn',title:'Distribute two binomials with a box',html:`${BOX2(['x','+3'],['x','+2'],['x²','3x','2x','6'],TINT)}<div class="big">(x + 2)(x + 3) = x² + <span style="color:var(--orange-ink)">3x + 2x</span> + <span style="color:var(--good)">6</span> = x² + 5x + 6</div><div class="trow">${DIA(6,5,2,3)}<div><b>Look!</b> 2 and 3 <b>multiply</b> to 6 and <b>add</b> to 5.<br>That’s the Part 5 puzzle!</div></div>`},
 AR('t1',`Distribute ${M('(x + 4)(x + 1)')}. Fill the boxes.`,{inner:['x','+1'],outer:['x','+4'],cells:[K('x^2'),K('x'),K('4x'),K('4')],tint:TINT},{tip:'Multiply the side by the top for each box.',hint:'x · x = x², x · 1 = x, 4 · x = 4x, 4 · 1 = 4.'}),
 {id:'t2',t:'fill',q:`So ${M('(x + 4)(x + 1) = x² + 5x + 4')}. Look at the numbers 4 and 1.`,parts:['4 × 1 =',{n:true,w:56},'(the last term)','\n','4 + 1 =',{n:true,w:56},'(the x term)'],key:[4,5],tip:'Multiply, then add.',good:'Yes! The two numbers multiply to the last term and add to the middle.'},
 {t:'learn',title:'Now reverse it',html:`${ARROWS('(x + ?)(x + ?)','x² + bx + c')}<ol class="steps-list"><li>Puzzle: <b>multiply to c</b>, <b>add to b</b>.</li><li>Put the two numbers in: ${M('(x + ▢)(x + ▢)')}</li><li>Check with the box.</li></ol><div class="trow"><span class="big" style="margin:0">x² + 7x + 12</span><span style="font:700 22px var(--f-ui);color:var(--muted)">→</span>${DIA(12,7,3,4)}<span style="font:700 22px var(--f-ui);color:var(--muted)">→</span><span class="big" style="margin:0">(x + 3)(x + 4)</span></div>`},
 {t:'story',html:`<h2>Problem 1: ${M('x² + 8x + 15')}</h2>`},
 D('t3',15,8,'Step 1: multiply to <b>15</b>, add to <b>8</b>.',{hint:'Pairs of 15: 1 and 15, 3 and 5.',show:'3 and 5'}),
 AR('t4','Step 2: the boxes are filled in. Put your numbers on the top and the side.',{inner:[K('x'),K('5')],outer:[K('x'),K('3')],cells:['x²','5x','3x','15'],tint:TINT},{tip:'What times x = 5x? What times x = 3x?',hint:'Top: x and 5. Side: x and 3.'}),
 E('t5',`Step 3: write ${M('x² + 8x + 15')} as two binomials.`,[15,8,1],'(x + 3)(x + 5)',{hint:'(side)(top): (x + 3)(x + 5).'}),
 {t:'story',html:`<h2>Problem 2: ${M('x² + 9x + 14')}</h2>`},
 D('t6',14,9,null,{hint:'Pairs of 14: 1 and 14, 2 and 7.',show:'2 and 7'}),
 {id:'t7',t:'fill',q:'Put the two numbers in.',parts:['x² + 9x + 14 = (x +',{n:true,w:56},')(x +',{n:true,w:56},')'],check:pairCheck(14,9),show:'(x + 2)(x + 7)',hint:'Use the numbers from your puzzle.'},
 MC7('t8',`Check by distributing: ${M('(x + 2)(x + 7)')} = ?`,['x² + 9x + 14','x² + 14x + 9','x² + 14','x² + 9x + 9'],0,['Yes: 7x + 2x = 9x and 2 · 7 = 14. It checks!','Add the x boxes: 7x + 2x = 9x.','You lost the middle: 7x + 2x.','2 · 7 = 14.']),
 {t:'learn',title:'Negative numbers',html:`<p>Use the <b>sign table</b> from Part 5. The signs go into the binomials.</p><div class="trow">${DIA(8,'−6','−2','−4')}<span class="big" style="margin:0">x² − 6x + 8 = (x − 2)(x − 4)</span></div><div class="trow">${DIA('−8',2,4,'−2')}<span class="big" style="margin:0">x² + 2x − 8 = (x + 4)(x − 2)</span></div>${BOX2(['x','−2'],['x','+4'],['x²','−2x','4x','−8'],TINT)}`},
 {t:'story',html:`<h2>Problem 3: ${M('x² − 7x + 10')}</h2>`},
 D('t9',10,-7,null,{hint:'Positive product, negative sum: both numbers are negative. Pairs of 10: 1 and 10, 2 and 5.',show:'−2 and −5'}),
 E('t10',`Factor ${M('x² − 7x + 10')}.`,[10,-7,1],'(x − 2)(x − 5)',{hint:'Your numbers are −2 and −5: (x − 2)(x − 5).'}),
 {t:'story',html:`<h2>Problem 4: ${M('x² + 3x − 10')}</h2>`},
 D('t11',-10,3,null,{hint:'Negative product: one positive, one negative. The bigger one is positive.',show:'5 and −2'}),
 AR('t12','Fill the top and side. Keep the signs!',{inner:[K('x'),K('5')],outer:[K('x'),K('-2')],cells:['x²','5x','−2x','−10'],tint:TINT},{tip:'What times x = −2x?',hint:'Top: x and 5. Side: x and −2.'}),
 E('t13',`Factor ${M('x² + 3x − 10')}.`,[-10,3,1],'(x + 5)(x − 2)',{hint:'(x + 5)(x − 2).'}),
 {t:'story',html:`<h2>Problem 5: ${M('x² − 4x − 21')}</h2>`},
 D('t14',-21,-4,null,{hint:'One positive, one negative. The bigger one is negative. Pairs of 21: 1 and 21, 3 and 7.',show:'−7 and 3'}),
 E('t15',`Factor ${M('x² − 4x − 21')}.`,[-21,-4,1],'(x − 7)(x + 3)'),
 {t:'story',html:`<h2>On your own</h2><div class="trow">${DIA('c','b','?','?')}<span>→</span><span class="big" style="margin:0">(x + ?)(x + ?)</span></div>`},
 E('t16',`Factor ${M('x² + 10x + 21')}.`,[21,10,1],'(x + 3)(x + 7)',{hint:'Multiply to 21, add to 10.'}),
 E('t17',`Factor ${M('x² − 9x + 20')}.`,[20,-9,1],'(x − 4)(x − 5)',{hint:'Multiply to 20, add to −9: both negative.'}),
 E('t18',`Factor ${M('x² + x − 12')}.`,[-12,1,1],'(x + 4)(x − 3)',{hint:'x means 1x, so b = 1. Multiply to −12, add to 1.'}),
 E('t19',`Factor ${M('x² − 2x − 24')}.`,[-24,-2,1],'(x − 6)(x + 4)',{hint:'Multiply to −24, add to −2.'}),
 MC7('t20',`Jordan factored ${M('x² + 5x − 6')} as ${M('(x + 2)(x + 3)')}. Is Jordan right?`,['Yes','No'],1,['Distribute: (x + 2)(x + 3) = x² + 5x + 6. The last sign is wrong.','Right. 2 · 3 = +6, not −6. It should be (x + 6)(x − 1).'],{hint:'Distribute Jordan’s answer. Does it match?'})
]},

/* ---------- PART 4: AC METHOD ---------- */
{id:'ac',title:'Part 7',short:'A',name:'The a·c Method',items:[
 {t:'learn',title:'Factoring 3 terms: the a·c method',html:`<p>A trinomial has 3 terms. To group, we need 4 terms, so we <b>split the middle term</b> into two pieces. The puzzle from Part 5 tells us how!</p>${STD}<p><b>Example:</b> factor ${M('2x² + 7x + 3')}. Each step below matches a step in the problems.</p>${XS(1,'Find a, b, c and a·c',`2x² + 7x + 3 matches ax² + bx + c<br>a = 2, b = 7, c = 3<br>a·c = 2 × 3 = <b>6</b>`)}${XS(2,'Find two numbers that multiply to a·c and add to b',`multiply to 6, add to 7<br>6 and 1 ${N2('6 × 1 = 6 and 6 + 1 = 7 ✓')}`)}${XS(3,'Split the middle term with those two numbers',`7x becomes 6x + 1x<br>2x² + <b>6x + 1x</b> + 3`)}${XS(4,'Group and factor',`2x(x + 3) + 1(x + 3) ${N2('GCF of each group')}<br>= (x + 3)(2x + 1) ${N2('take out (x + 3)')}`)}${XS(5,'Check by multiplying',`(x + 3)(2x + 1) = 2x² + x + 6x + 3 = 2x² + 7x + 3 ✓`)}`},
 {t:'story',html:`<h2>Guided: ${M('x² + 7x + 10')}</h2><p>Each step shows the same step done on ${M('x² + 8x + 12')}. Follow the example, then do your problem.</p>${STD}`},
 {id:'a1',t:'fill',q:'Step 1: find a, b, c and a·c.',parts:['a =',{n:true,w:52},'b =',{n:true,w:52},'c =',{n:true,w:52},'a·c =',{n:true,w:62}],check:abcCheck(1,7,10),ex:EX('Step 1','x² + 8x + 12',`x² + 8x + 12 is 1x² + 8x + 12 ${N2('compare to ax² + bx + c')}<br>a = 1 ${N2('nothing in front of x² means 1')}<br>b = 8, c = 12<br>a·c = 1 × 12 = <b>12</b>`),show:'a = 1, b = 7, c = 10, a·c = 10',hint:'When nothing is written in front of x², a = 1.'},
 D('a2',10,7,'Step 2: find two numbers that multiply to <b>a·c = 10</b> and add to <b>b = 7</b>.',{show:'2 and 5',ex:EX('Step 2','x² + 8x + 12',`multiply to 12, add to 8<br>1 and 12 ${N2('add to 13 ✗')}<br>2 and 6 ${N2('add to 8 ✓')}<br>The numbers are <b>2 and 6</b>.`)}),
 {id:'a3',t:'fill',q:'Step 3: split the middle term with your two numbers.',parts:['x² +',{n:true,w:56},'x +',{n:true,w:56},'x + 10'],check:pairCheck(10,7),ex:EX('Step 3','x² + 8x + 12',`8x becomes 2x + 6x<br>x² + 8x + 12 = x² + <b>2</b>x + <b>6</b>x + 12`),show:'x² + 2x + 5x + 10'},
 E('a4',`Step 4: group and factor. ${M('x² + 7x + 10')} = ?`,[10,7,1],'(x + 2)(x + 5)',{hint:'x(x + 2) + 5(x + 2) = ?',ex:EX('Step 4','x² + 8x + 12',`x² + 2x + 6x + 12<br>= x(x + 2) + 6(x + 2) ${N2('GCF of each group')}<br>= (x + 2)(x + 6) ${N2('take out (x + 2)')}`)}),
 {t:'story',html:`<h2>Guided: ${M('2x² + 11x + 5')}</h2><p>Now a is not 1. Follow the example ${M('2x² + 7x + 3')} in each step.</p>${STD}`},
 {id:'a5',t:'fill',q:'Step 1: find a, b, c and a·c.',parts:['a =',{n:true,w:52},'b =',{n:true,w:52},'c =',{n:true,w:52},'a·c =',{n:true,w:62}],check:abcCheck(2,11,5),ex:EX('Step 1','2x² + 7x + 3',`2x² + 7x + 3 matches ax² + bx + c<br>a = 2, b = 7, c = 3<br>a·c = 2 × 3 = <b>6</b> ${N2('multiply a and c, not b')}`),show:'a = 2, b = 11, c = 5, a·c = 10'},
 D('a6',10,11,'Step 2: multiply to <b>a·c = 10</b> and add to <b>b = 11</b>.',{show:'10 and 1',ex:EX('Step 2','2x² + 7x + 3',`multiply to 6, add to 7<br>2 and 3 ${N2('add to 5 ✗')}<br>1 and 6 ${N2('add to 7 ✓')}<br>The numbers are <b>6 and 1</b>.`)}),
 {id:'a7',t:'fill',q:'Step 3: split the middle term.',parts:['2x² +',{n:true,w:56},'x +',{n:true,w:56},'x + 5'],check:pairCheck(10,11),ex:EX('Step 3','2x² + 7x + 3',`7x becomes 6x + 1x<br>2x² + 7x + 3 = 2x² + <b>6</b>x + <b>1</b>x + 3`),show:'2x² + 10x + 1x + 5'},
 E('a8',`Step 4: group and factor. ${M('2x² + 11x + 5')} = ?`,[5,11,2],'(x + 5)(2x + 1)',{hint:'2x(x + 5) + 1(x + 5) = ?',ex:EX('Step 4','2x² + 7x + 3',`2x² + 6x + 1x + 3<br>= 2x(x + 3) + 1(x + 3) ${N2('GCF of each group')}<br>= (x + 3)(2x + 1) ${N2('take out (x + 3)')}<br>Check: (x + 3)(2x + 1) = 2x² + x + 6x + 3 = 2x² + 7x + 3 ✓`)}),
 {t:'story',html:`<h2>Your turn, with less help: ${M('3x² − 10x + 8')}</h2><p>This one has a minus sign. The example ${M('2x² − 7x + 6')} shows how to handle it. Keep the minus with b: here b = −10.</p>`},
 {id:'a9',t:'fill',q:'Find a·c, then two numbers that multiply to a·c and add to b.',parts:['a·c =',{n:true,w:62},'. The two numbers are',{n:true,w:56},'and',{n:true,w:56},'.'],check:v=>{if(num(v[0])!==24)return{ok:false,msg:'a = 3 and c = 8, so a·c = ?'};return pairCheck(24,-10,1)(v)},show:'a·c = 24; −4 and −6',ex:EX('Steps 1–2','2x² − 7x + 6',`a = 2, b = −7, c = 6 ${N2('b keeps its minus sign')}<br>a·c = 2 × 6 = <b>12</b><br>multiply to 12, add to −7 ${N2('both negative')}<br>−3 and −4 ${N2('(−3)(−4) = 12, −3 + (−4) = −7 ✓')}`),hint:'Multiply to 24, add to −10: both numbers are negative.'},
 E('a10',`Factor ${M('3x² − 10x + 8')}.`,[8,-10,3],'(3x − 4)(x − 2)',{hint:'Split: 3x² − 4x − 6x + 8 = x(3x − 4) − 2(3x − 4).',ex:EX('Steps 3–4','2x² − 7x + 6',`2x² − 3x − 4x + 6 ${N2('split −7x')}<br>= x(2x − 3) − 2(2x − 3) ${N2('take out −2 so the parentheses match')}<br>= (2x − 3)(x − 2)`)}),
 {t:'learn',title:'Shortcut when a = 1',html:`<p>Remember Part 6: when the trinomial starts with just ${M('x²')}, the two puzzle numbers go straight into the answer:</p><div class="work">x² − 2x − 15 <span class="note2">multiply to −15, add to −2: −5 and 3</span><br>= (x − 5)(x + 3)</div><p>You can always use grouping too. Both ways give the same answer.</p>`},
 E('a11',`Factor ${M('x² − 2x − 15')}.`,[-15,-2,1],'(x − 5)(x + 3)'),
 E('a12',`Factor ${M('x² + 9x + 14')}.`,[14,9,1],'(x + 2)(x + 7)',{hint:'Multiply to 14, add to 9.'}),
 E('a13',`Factor ${M('2x² + x − 6')}.`,[-6,1,2],'(2x − 3)(x + 2)',{hint:'a·c = −12. Two numbers: multiply to −12, add to 1 → 4 and −3. Split: 2x² + 4x − 3x − 6.'}),
 E('a14',`Factor ${M('6x² + 11x + 4')}.`,[4,11,6],'(3x + 4)(2x + 1)',{hint:'a·c = 24. Two numbers: 8 and 3. Split: 6x² + 8x + 3x + 4.'}),
 {t:'learn',title:'Always look for a GCF first',html:`<div class="work">4x² + 10x − 6<br>= 2(2x² + 5x − 3) <span class="note2">GCF first</span><br>= 2(2x − 1)(x + 3) <span class="note2">then a·c = −6: numbers 6 and −1</span></div><p>Keep the GCF in front of your final answer.</p>`},
 E('a15',`Factor completely: ${M('4x² + 10x − 6')}.`,[-6,10,4],'2(2x − 1)(x + 3)',{hint:'Take out 2 first. Then factor 2x² + 5x − 3 (a·c = −6: 6 and −1).'}),
 E('a16',`<b>Challenge:</b> factor ${M('6x² − 7x − 20')}.`,[-20,-7,6],'(2x − 5)(3x + 4)',{opt:true,hint:'a·c = −120. Two numbers that multiply to −120 and add to −7: −15 and 8.'})
]},

/* ---------- WRAP-UP ---------- */
{id:'wrap',title:'Wrap-up',short:'W',name:'Put it together',items:[
 {t:'learn',title:'How to factor',html:FLOW},
 {id:'w1',t:'mc',q:'What should you always look for <b>first</b> when factoring?',opts:['A GCF','Two numbers that add to b','Four terms'],key:0},
 {id:'w2',t:'fill',q:'Finish the sentence.',parts:['To factor ax² + bx + c, I find two numbers that multiply to',['a·c','b','c'],'and add to',['a·c','b','c'],'. Then I split the',['first','middle','last'],'term and factor by',['grouping','guessing','dividing'],'.'],key:['a·c','b','middle','grouping']},
 E('w3',`Show what you know: factor ${M('3x² + 15x + 18')} completely.`,[18,15,3],'3(x + 2)(x + 3)',{hint:'GCF first: 3(x² + 5x + 6). Then multiply to 6, add to 5.'}),
 {id:'w4',t:'scale',q:'How well can you do each of these now? (1 = not yet, 4 = I could teach it)',items:['Factor out the GCF.','Factor 4 terms by grouping.','Find two numbers that multiply to one number and add to another.','Factor 3 terms with the a·c method.']},
 {id:'w5',t:'text',opt:true,q:'What is one question you still have about factoring?'}
]}
];

window.LESSON={id:'FACT1',title:'Introduction to Factoring',sub:'Math 1 · Unit 7',sections:SECTIONS};
})();
