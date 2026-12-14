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
const pairCheck=(prod,sum,i=0)=>v=>{const a=num(v[i]),b=num(v[i+1]);if(a===null||b===null)return{ok:false,msg:'Fill in both numbers.',blank:true};
  return Math.abs(a*b-prod)<1e-9&&Math.abs(a+b-sum)<1e-9?{ok:true,msg:`Yes: ${a} × ${b} = ${prod} and ${a} + ${b} = ${sum}.`}:{ok:false,msg:`Use the two numbers from the puzzle: they multiply to ${prod} and add to ${sum}.`}};
const abcCheck=(a,b,c)=>v=>{const n=v.map(num);const ac=a*c;
  if(n[0]===a&&n[1]===b&&n[2]===c&&n[3]===ac)return{ok:true,msg:`Right: a·c = ${a} × ${c} = ${ac}.`};
  if(n[0]===a&&n[1]===b&&n[2]===c)return{ok:false,msg:`a, b and c are right. Now multiply a × c.`};
  return{ok:false,msg:'a is the number in front of x², b is the number in front of x, c is the number alone. Keep the signs!'}};

/* pictures */
const AREA=`<div class="scroll"><table class="tbl" style="margin:8px auto"><tr><th>×</th><th>x</th><th>+ 2</th></tr><tr><th>3x</th><td>3x²</td><td>6x</td></tr></table></div>`;
const DIAMOND_EX=`<div class="diamond" style="width:200px;height:200px"><svg viewBox="0 0 240 240" aria-hidden="true"><path d="M20 20L220 220M220 20L20 220" stroke="currentColor" stroke-width="3"/></svg><div class="dtop"><small>multiply to</small><b>12</b></div><div class="dbot"><small>add to</small><b>7</b></div><div style="position:absolute;left:0;top:50%;transform:translateY(-50%);font:700 22px var(--f-ui);background:var(--paper);padding:4px 10px;border-radius:8px;color:var(--blue-ink)">3</div><div style="position:absolute;right:0;top:50%;transform:translateY(-50%);font:700 22px var(--f-ui);background:var(--paper);padding:4px 10px;border-radius:8px;color:var(--blue-ink)">4</div></div>`;
const FLOW=`<ol class="steps-list"><li><b>Always first:</b> is there a GCF? Factor it out.</li><li><b>4 terms?</b> Factor by grouping.</li><li><b>3 terms (ax² + bx + c)?</b> Find two numbers that multiply to a·c and add to b. Split the middle term, then group.</li><li><b>Check</b> by multiplying your factors back out.</li></ol>`;

/* ===================================================================== */
const SECTIONS=[

/* ---------- START ---------- */
{id:'start',title:'Start here',short:'S',items:[
 {t:'learn',title:'What you will learn today',html:`<ul class="goals"><li>Factor out the <b>greatest common factor (GCF)</b>.</li><li>Factor <b>4 terms</b> by <b>grouping</b>.</li><li>Find <b>two numbers</b> that multiply to one number and add to another.</li><li>Factor <b>3 terms</b> (like ${M('2x² + 7x + 3')}) with the <b>a·c method</b>.</li></ul>
 <h3>How this works</h3><ol class="how"><li>Read each <span class="tagl learn">Learn</span> box first. It shows you how with an example.</li><li>Answer one step at a time, then press <b>Check</b>.</li><li>Stuck? Press <b>Hint</b>. After two tries you can press <b>Show me</b>.</li><li>Your work saves by itself. Use the same first name if you come back.</li></ol>
 <h3>Typing math</h3><p>Use the buttons under the answer box, or type: <b>x^2</b> for x², parentheses for groups, and <b>-</b> for minus. Examples: <code>3x(x+2)</code> and <code>(x-4)(2x+1)</code>.</p>`},
 {id:'s1',t:'expr',q:`Practice typing. Type ${M('x² + 3x')} in the box (use the <b>x²</b> button or type x^2).`,ph:'x^2 + 3x',check:v=>{try{return pstr(poly(parse(v)))==='x² + 3x'?{ok:true,msg:'Perfect. You are ready.'}:{ok:false,msg:'The box reads that as '+pstr(poly(parse(v)))+'. Try again.'}}catch(e){return{ok:false,msg:'Type x^2 + 3x, or press the x² button, then + 3x.'}}},show:'x^2 + 3x'}
]},

/* ---------- PART 1: GCF ---------- */
{id:'gcf',title:'Part 1',short:'G',name:'Greatest Common Factor',items:[
 {t:'learn',title:'What does factoring mean?',html:`<p><b>Multiplying</b> (distributing) turns a product into a sum:</p><div class="work">3x(x + 2) = 3x·x + 3x·2 = 3x² + 6x</div>${AREA}<p><b>Factoring</b> goes backward: it turns a sum into a product.</p><div class="work">3x² + 6x = 3x(x + 2)</div><p>It is like writing 12 as 3 × 4. Same value, written as things multiplied together.</p>`},
 {id:'g1',t:'fill',q:`Warm up by multiplying. Distribute: ${M('3x(x + 4)')}`,parts:['3x(x + 4) =',{n:true,w:60},'x² +',{n:true,w:60},'x'],key:[3,12],hint:'3x · x = 3x². Then 3x · 4 = ?'},
 {t:'learn',title:'Finding the GCF',html:`<p>The <b>greatest common factor</b> is the biggest thing that divides into <b>every</b> term.</p><ul><li><b>Number part:</b> the biggest number that divides all the numbers.</li><li><b>x part:</b> the <b>smallest</b> power of x that is in every term. If any term has no x, the GCF has no x.</li></ul><div class="example"><b>Example:</b> 6x² and 9x<br>Numbers: 6 and 9 → GCF is <b>3</b>. &nbsp; x’s: x² and x → smallest is <b>x</b>.<br>GCF = <b>3x</b></div>`},
 {id:'g2',t:'fill',q:'What is the GCF of 12 and 18?',parts:['GCF =',{n:true,w:70}],key:[6],hint:'List factors of 12: 1, 2, 3, 4, 6, 12. Which is the biggest that also divides 18?'},
 {id:'g3',t:'mc',q:`What is the GCF of ${M('x³')} and ${M('x²')}?`,opts:['x³','x²','x','1'],key:1,hint:'Use the smallest power that is in both.',why:'x² goes into both x³ and x². x³ does not go into x².'},
 {id:'g4',t:'fill',q:`Find the GCF of ${M('8x²')} and ${M('12x')}.`,parts:['Number part:',{n:true,w:60},'x part:',['no x','x','x²']],key:[4,'x'],hint:'The biggest number that divides 8 and 12 is 4. The smallest power of x in both terms is x.'},
 {id:'g5',t:'fill',q:`Find the GCF of all three terms: ${M('10x² + 15x + 5')}.`,parts:['Number part:',{n:true,w:60},'x part:',['no x','x','x²']],key:[5,'no x'],hint:'The last term, 5, has no x at all. So the GCF can’t have an x.'},
 {t:'learn',title:'Factoring out the GCF',html:`<ol class="steps-list"><li>Find the GCF of all the terms.</li><li>Divide <b>each</b> term by the GCF.</li><li>Write: GCF( what is left ).</li><li>Check by multiplying back.</li></ol><div class="work">6x² + 9x<br>GCF = 3x <span class="note2">6x² ÷ 3x = 2x &nbsp; 9x ÷ 3x = 3</span><br>= 3x(2x + 3) <span class="note2">check: 3x·2x = 6x², 3x·3 = 9x ✓</span></div>`},
 {id:'g6',t:'fill',q:`Factor ${M('5x² + 15x')}. The GCF is 5x.`,parts:['5x² + 15x = 5x( x +',{n:true,w:60},')'],key:[3],hint:'15x ÷ 5x = ?'},
 {id:'g7',t:'fill',q:`Factor ${M('4x² − 10x')}.`,parts:['4x² − 10x =',{n:true,w:60},'x(',{n:true,w:60},'x −',{n:true,w:60},')'],key:[2,2,5],hint:'The GCF is 2x. Then 4x² ÷ 2x = 2x and 10x ÷ 2x = 5.'},
 {id:'g8',t:'fill',q:`Factor ${M('3x² + 12x + 18')}.`,parts:['3x² + 12x + 18 =',{n:true,w:60},'( x² +',{n:true,w:60},'x +',{n:true,w:60},')'],key:[3,4,6],hint:'18 has no x, so the GCF is just a number: 3. Divide each term by 3.'},
 {id:'g9',t:'mc',q:`Which shows ${M('12x² + 8x')} with the <b>greatest</b> common factor taken out?`,opts:['2x(6x + 4)','4(3x² + 2x)','4x(3x + 2)','x(12x + 8)'],key:2,hint:'Look inside the parentheses. If the terms inside still share a factor, the GCF wasn’t the greatest.',why:'4x is the GCF. In the other choices, the terms in the parentheses still share a factor.'},
 E('g10',`Now on your own. Factor ${M('7x² + 21x')}.`,[0,21,7],'7x(x + 3)',{opts:{gcf:true},hint:'GCF: biggest number dividing 7 and 21, and the smallest power of x.'}),
 E('g11',`Factor ${M('6x² − 4x')}.`,[0,-4,6],'2x(3x − 2)',{opts:{gcf:true},hint:'The GCF is 2x. Keep the minus sign inside.'}),
 E('g12',`Factor ${M('5x² + 20x − 10')}.`,[-10,20,5],'5(x² + 4x − 2)',{opts:{gcf:true},hint:'−10 has no x, so the GCF is only a number.'})
]},

/* ---------- PART 2: GROUPING ---------- */
{id:'group',title:'Part 2',short:'R',name:'Factor by Grouping',items:[
 {t:'learn',title:'A whole group can be a common factor',html:`<p>Look at ${M('3(x + 2) + x(x + 2)')}. Both parts have <b>(x + 2)</b>.</p><p>It is like “3 apples + x apples = (3 + x) apples,” where the apple is (x + 2):</p><div class="work">3(x + 2) + x(x + 2) = (x + 2)(3 + x) = (x + 2)(x + 3)</div>`},
 {id:'r1',t:'mc',q:`What common factor do ${M('5(x + 4)')} and ${M('x(x + 4)')} share?`,opts:['5','x','(x + 4)','5x'],key:2,why:'Both parts have (x + 4).'},
 E('r2',`Factor out the common group: ${M('x(x + 4) + 5(x + 4)')}`,[20,9,1],'(x + 4)(x + 5)',{hint:'Take (x + 4) out. What is left from each part? x and + 5.',opts:{equalOnly:true}}),
 {t:'learn',title:'Factoring 4 terms by grouping',html:`<ol class="steps-list"><li>Group the first two terms and the last two terms.</li><li>Factor the GCF out of each group.</li><li>The two parentheses should match.</li><li>Factor out the matching parentheses.</li></ol><div class="work">x² + 3x + 2x + 6<br>= <b>x</b>(x + 3) + <b>2</b>(x + 3) <span class="note2">GCF of x² + 3x is x; GCF of 2x + 6 is 2</span><br>= (x + 3)(x + 2) <span class="note2">take out the matching (x + 3)</span></div>`},
 {id:'r3',t:'fill',q:`Group ${M('x² + 2x + 3x + 6')}. Fill in the parentheses.`,parts:['x( x +',{n:true,w:56},') + 3( x +',{n:true,w:56},')'],key:[2,2],hint:'x² + 2x = x(x + ?). 3x + 6 = 3(x + ?).'},
 E('r4',`Now finish: factor ${M('x² + 2x + 3x + 6')}.`,[6,5,1],'(x + 2)(x + 3)',{hint:'Take out the matching (x + 2). What is left? x and + 3.'}),
 {id:'r5',t:'fill',q:`Group ${M('x² − 4x + 5x − 20')}.`,parts:['x( x −',{n:true,w:56},') + 5( x −',{n:true,w:56},')'],key:[4,4],hint:'x² − 4x = x(x − ?). 5x − 20 = 5(x − ?).'},
 E('r6',`Finish: factor ${M('x² − 4x + 5x − 20')}.`,[-20,1,1],'(x − 4)(x + 5)',{hint:'The matching group is (x − 4). What is left is x + 5.'}),
 {t:'learn',title:'When the third term is negative',html:`<p>If the second group starts with a minus, take out a <b>negative</b> number so the parentheses match.</p><div class="work">x² + 3x − 2x − 6<br>= x(x + 3) <b>− 2</b>(x + 3) <span class="note2">−2·x = −2x and −2·3 = −6 ✓</span><br>= (x + 3)(x − 2)</div><p class="tip">If you took out +2, you’d get 2(−x − 3), which doesn’t match (x + 3).</p>`},
 {id:'r7',t:'fill',q:`Group ${M('x² + 3x − 2x − 6')} with a negative GCF in the second group.`,parts:['x( x + 3 ) −',{n:true,w:56},'( x +',{n:true,w:56},')'],key:[2,3],hint:'Factor −2 out of −2x − 6.'},
 E('r8',`Finish: factor ${M('x² + 3x − 2x − 6')}.`,[-6,1,1],'(x + 3)(x − 2)'),
 {id:'r9',t:'fill',q:`Now with a number in front of x². Group ${M('3x² + 6x + 2x + 4')}.`,parts:[{n:true,w:56},'x( x +',{n:true,w:56},') +',{n:true,w:56},'( x +',{n:true,w:56},')'],key:[3,2,2,2],hint:'GCF of 3x² + 6x is 3x. GCF of 2x + 4 is 2.'},
 E('r10',`Finish: factor ${M('3x² + 6x + 2x + 4')}.`,[4,8,3],'(x + 2)(3x + 2)',{hint:'Take out (x + 2). What is left is 3x + 2.'}),
 E('r11',`On your own: factor ${M('6x² + 9x + 4x + 6')}.`,[6,13,6],'(2x + 3)(3x + 2)',{hint:'First group: 3x(2x + 3). Second group: 2(2x + 3).'}),
 E('r12',`On your own: factor ${M('2x² − 8x − 3x + 12')}.`,[12,-11,2],'(x − 4)(2x − 3)',{hint:'First group: 2x(x − 4). Second group starts with a minus, so take out −3: −3(x − 4).'})
]},

/* ---------- PART 3: PRODUCT-SUM PUZZLES ---------- */
{id:'puzzle',title:'Part 3',short:'D',name:'Multiply & Add Puzzles',items:[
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

/* ---------- PART 4: AC METHOD ---------- */
{id:'ac',title:'Part 4',short:'A',name:'The a·c Method',items:[
 {t:'learn',title:'Factoring 3 terms: the a·c method',html:`<p>A trinomial looks like ${M('ax² + bx + c')}. To group, we need 4 terms, so we <b>split the middle term</b> into two pieces. The puzzle tells us how!</p><ol class="steps-list"><li>Find a, b, c, and <b>a·c</b>.</li><li>Find two numbers that <b>multiply to a·c</b> and <b>add to b</b>.</li><li>Use them to split the middle term: bx becomes two x terms.</li><li>Factor by grouping.</li><li>Check by multiplying.</li></ol><div class="work">2x² + 7x + 3 <span class="note2">a = 2, b = 7, c = 3, a·c = 6</span><br>numbers: 6 and 1 <span class="note2">6 × 1 = 6, 6 + 1 = 7</span><br>= 2x² + 6x + 1x + 3<br>= 2x(x + 3) + 1(x + 3)<br>= (x + 3)(2x + 1)</div>`},
 {t:'story',html:`<h2>Guided: ${M('x² + 7x + 10')}</h2>`},
 {id:'a1',t:'fill',q:'Step 1: find a, b, c and a·c.',parts:['a =',{n:true,w:52},'b =',{n:true,w:52},'c =',{n:true,w:52},'a·c =',{n:true,w:62}],check:abcCheck(1,7,10),show:'a = 1, b = 7, c = 10, a·c = 10',hint:'When nothing is written in front of x², a = 1.'},
 D('a2',10,7,'Step 2: find two numbers that multiply to <b>a·c = 10</b> and add to <b>b = 7</b>.',{show:'2 and 5'}),
 {id:'a3',t:'fill',q:'Step 3: split the middle term with your two numbers.',parts:['x² +',{n:true,w:56},'x +',{n:true,w:56},'x + 10'],check:pairCheck(10,7),show:'x² + 2x + 5x + 10'},
 E('a4',`Step 4: group and factor. ${M('x² + 7x + 10')} = ?`,[10,7,1],'(x + 2)(x + 5)',{hint:'x(x + 2) + 5(x + 2) = ?'}),
 {t:'story',html:`<h2>Guided: ${M('2x² + 11x + 5')}</h2>`},
 {id:'a5',t:'fill',q:'Step 1: find a, b, c and a·c.',parts:['a =',{n:true,w:52},'b =',{n:true,w:52},'c =',{n:true,w:52},'a·c =',{n:true,w:62}],check:abcCheck(2,11,5),show:'a = 2, b = 11, c = 5, a·c = 10'},
 D('a6',10,11,'Step 2: multiply to <b>a·c = 10</b> and add to <b>b = 11</b>.',{show:'10 and 1'}),
 {id:'a7',t:'fill',q:'Step 3: split the middle term.',parts:['2x² +',{n:true,w:56},'x +',{n:true,w:56},'x + 5'],check:pairCheck(10,11),show:'2x² + 10x + 1x + 5'},
 E('a8',`Step 4: group and factor. ${M('2x² + 11x + 5')} = ?`,[5,11,2],'(x + 5)(2x + 1)',{hint:'2x(x + 5) + 1(x + 5) = ?'}),
 {t:'story',html:`<h2>Your turn, with less help: ${M('3x² − 10x + 8')}</h2>`},
 {id:'a9',t:'fill',q:'Find a·c, then two numbers that multiply to a·c and add to b.',parts:['a·c =',{n:true,w:62},'. The two numbers are',{n:true,w:56},'and',{n:true,w:56},'.'],check:v=>{if(num(v[0])!==24)return{ok:false,msg:'a = 3 and c = 8, so a·c = ?'};return pairCheck(24,-10,1)(v)},show:'a·c = 24; −4 and −6',hint:'Multiply to 24, add to −10: both numbers are negative.'},
 E('a10',`Factor ${M('3x² − 10x + 8')}.`,[8,-10,3],'(3x − 4)(x − 2)',{hint:'Split: 3x² − 4x − 6x + 8 = x(3x − 4) − 2(3x − 4).'}),
 {t:'learn',title:'Shortcut when a = 1',html:`<p>When the trinomial starts with just ${M('x²')}, the two puzzle numbers go straight into the answer:</p><div class="work">x² − 2x − 15 <span class="note2">multiply to −15, add to −2: −5 and 3</span><br>= (x − 5)(x + 3)</div><p>You can always use grouping too. Both ways give the same answer.</p>`},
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
