'use strict';
const fs = require('node:fs'), assert = require('node:assert/strict');
const cs = require('./stories.js'), examples = require('./opportunities.js');
const read = file => fs.readFileSync(file, 'utf8');
const pic = name => 'data:image/webp;base64,'+fs.readFileSync('art/'+name+'.webp').toString('base64');
const dims = ['人群','渠道','内容','产品'], level = ['','待验证','有线索','有记录'];
const stages = ['刚有想法','看到线索','已有行动记录'];
const icon = '<span class="sign" aria-hidden="true"><i></i></span>';
const logo = `<a href="#home" class="logo" aria-label="原力增长 企业大脑 首页">${icon}<b>原力增长</b><span>企业大脑</span></a>`;
assert.equal(cs.length,6);
assert.deepEqual(cs.map(c=>c.key),Object.keys(examples));
const scenes = cs.map(c=>`--pic-${c.key}:url(${pic(c.art)});`).join('');
const switches = cs.map((c,i)=>`<a href="#${c.key}" data-story="${c.key}" ${i===0?'aria-current="true"':''}>${c.name}</a>`).join('');
const buttons = cs.map((c,i)=>`<button type="button" data-brain="${i}" aria-pressed="${!i}">${c.name}</button>`).join('');
function gallery(c){
 const v=examples[c.key];
 return `<a href="#${c.key}" class="story" data-story="${c.key}">
  <div class="photo" style="--shot:var(--pic-${c.key})"><div role="img" aria-label="${c.alt}（AI 场景示意）"></div><span>${c.name} <small>${c.role}</small></span></div>
  <div class="storybody"><div class="target">${c.target}</div><h3>${c.hook}</h3><p>${c.pitch}</p><div class="storyfoot"><span>${c.key==='scene'?'第 37 手 · 比较两种开场':'第 37 手 · '+v.after}</span><i aria-hidden="true">＋</i></div></div>
 </a>`;
}
function heatmap(c){
 assert.equal(c.paths.length,3);
 return `<div class="map"><div class="maphead"><h3>三条探索路径的证据</h3><div class="legend">${[3,2,1].map(l=>`<span><i class="heat${l}"></i>${level[l]}</span>`).join('')}</div></div>
 <p class="meta">颜色只标记证据进展，不代表收益高低。<span class="withjs">点选任一列，查看这条路径的依据。</span></p>
 <table aria-label="${c.name}的三条探索路径"><thead><tr><th scope="col">维度</th>${c.paths.map(([name],i)=>`<th scope="col"><button data-path="${i}" aria-pressed="${i===1}">${name}</button></th>`).join('')}</tr></thead>
 <tbody>${dims.map((dim,j)=>`<tr><th scope="row">${dim}</th>${c.paths.map(([path,items],i)=>{
 assert.equal(items.length,4);const n=Number(items[j].slice(-1)),txt=items[j].slice(0,-1);assert(level[n]);
 return `<td><button class="heat${n}" data-path="${i}" aria-pressed="${i===1}" aria-label="${path}，${dim}，${txt}，${level[n]}">${txt}<small>${level[n]}</small></button></td>`
 }).join('')}</tr>`).join('')}</tbody></table>
 <div class="insight" aria-live="polite">${c.paths.map(([name,,note],i)=>`<div class="pathnote${i===1?' active':''}"><b>${name}</b><p>${note}</p></div>`).join('')}</div></div>`;
}
function entry(c,i){
 const next=cs[(i+1)%cs.length], v=examples[c.key], ab=c.key==='scene';
 const questions=c.key==='talent'?['找谁','去哪找','怎么聊','给什么机会']:c.key==='return'?['关注谁','在哪观察','怎么引导','改什么']:['卖给谁','在哪遇见','说什么','提供什么'];
 assert.equal(v.rows.length,4);
 return `<article class="entry${i?'':' active'}" id="${c.key}" aria-label="${c.name}案例">
  <div class="openstory">
    <div class="thesis" style="--shot:var(--pic-${c.key})">
      <div class="eyebrow">${c.name}　/　${c.target}</div>
      <h3 class="storytitle" tabindex="-1">${c.move}</h3>
    </div>
    <dl class="why"><div><dt>经营难题</dt><dd>${c.ask}</dd></div><div><dt>原力大脑从哪里找到线索？</dt><dd>${c.signal}</dd></div></dl>
  </div>
  <div class="comparison">
    <div class="comparepane">
      <h3>${ab?'同样的条件，只换一句开场':'换个做法，哪一步最值得试？'}</h3>
      <p class="meta withjs">点选下面任意一行，看看具体怎么做。</p>
      <div class="colheads" aria-hidden="true"><span>四维对照</span><div><small>${ab?'开场 A':'常规做法'}</small>${v.before}</div><div><small>${ab?'开场 B':'第 37 手'}</small>${v.after}</div></div>
      <div class="choices" role="group" aria-label="${c.name}四维对照">
      ${v.rows.map(([old,alt],j)=>`<button class="dimension" data-dim="${j}" aria-pressed="${j===v.focus}" aria-controls="${c.key}-tip-${j}">
        <span class="dimensionname"><i aria-hidden="true" class="glyph g${j}"></i><b>${dims[j]}</b><small>${questions[j]}</small></span>
        <span><span class="sr">${v.before}</span>${old}</span>
        <span><span class="sr">${v.after}</span>${alt}</span>
      </button>`).join('')}</div>
      <div class="try" aria-live="polite">${v.rows.map((r,j)=>`<div id="${c.key}-tip-${j}" class="hint${j===v.focus?' active':''}"><b>${questions[j]}？</b>${r[2]}</div>`).join('')}</div>
    </div>
    <div class="decision"><div><div class="eyebrow">第 37 手</div><h3>${v.after}${ab?'，能带来更多订单吗？':''}</h3><p>${c.action}</p></div>
     <dl><div><dt>已有证据</dt><dd>${v.known}</dd></div><div><dt>还要验证</dt><dd>${v.unknown}</dd></div><div><dt>看哪些结果</dt><dd>${c.metric}</dd></div></dl>
    </div>
  </div>
  <details class="research"><summary>查看四维热力图与判断依据</summary><div class="casemain">${heatmap(c)}
    <div class="value"><div><h3>这一步改变了什么决策？</h3><p>${c.win}</p></div>
    <div><h4>证据的边界</h4><p>${c.limit}</p></div><div class="measure"><h4>还有哪种可能？</h4><p>${c.counter}</p></div></div></div>
  </details>
  <div class="take"><div><div class="kicker">换成你的企业</div><h3>${c.transfer}</h3></div><div class="takeactions"><a href="#brain" data-model="${i}" class="see">看原力大脑怎么分析</a><a href="#lab" class="button navy" data-model="${i}">借这一手做实验</a></div></div>
  <div class="endlinks"><a href="#cases">回到六大案例</a><a href="#${next.key}" data-story="${next.key}">下一案　${next.name}</a></div>
 </article>`;
}
function brainExample(c,i){
 const v=examples[c.key];
 return `<div class="record${i?'':' active'}"><h3>${c.name}<span> / </span>${c.target}</h3>
   <dl>${[['对照材料',v.source],['发现信号',v.clue],['排除巧合',c.counter],['复盘时留下',v.memory]].map(([name,s])=>`<div><dt>${name}</dt><dd>${s}</dd></div>`).join('')}</dl>
   <a href="#lab" data-model="${i}" class="button gold">查看${c.name}实验卡</a>
   </div>`;
}
function labPlan(c,j){
 const plans=[
 [['先找一条证据',c.evidence],['本周小实验',c.test],['判断标准',c.check]],
 [['先排除巧合',c.counter],['只改一个条件',c.test],['决定是否继续',c.check]],
 [['复盘真实行动',c.progress],['再做一次对照',c.test],['决定是否扩大',c.check]]
 ];
 return `<section class="plan${j===0?' active':''}"><div class="planhd"><span>本周增长实验卡</span><span>${c.name} · ${stages[j]}</span></div>
 <h3>${c.transfer}</h3><dl>${plans[j].map(([label,p])=>`<div><dt>${label}</dt><dd>${p}</dd></div>`).join('')}</dl>
 <p class="labfoot">带到下次经营会　·　${c.metric}</p></section>`
}
const ideas = [
 ['借势合力','新需求遇上了你的哪项长处？','看客户需求和渠道怎么变，再看自己擅长什么、愿意长期做什么、什么能持续带来回报。','老客开始需要养护，店里刚好有修复手艺。'],
 ['四维价值空间','换一种组合，谁更愿意买单？','把人群、渠道、内容和产品放在一起看。先找出一种新组合，再挑一个关键变化去试。','有养护需要的老客，可以预约回店修旧物。'],
 ['贝叶斯第 37 手','什么证据能让你改变主意？','先说出自己的猜想，再找反例。新证据来了，就调整对这个机会的判断。','也许来维修的老客，本来就更爱买。']
];
const seasons = [
 ['探索','借势合力','找到需求变了、团队又有优势的地方。','机会地图'],
 ['验证','品类独创','让客户做一次真实选择，看他愿意为什么付钱。','增长实验卡'],
 ['聚焦放大','链路创新','把获客、成交和交付一起算清，看多做一单还能赚多少。','单笔利润账'],
 ['复制','壁垒锁定','记下什么条件下能重现结果，让团队下次接着用。','企业决策记录']
];
const main=`<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<meta name="description" content="从六个经营难题看懂原力增长方法论与原力大脑。用四维价值空间图探索自己的第 37 手，带走一张本周增长实验卡。">
<title>原力增长 · 企业大脑｜找到你企业的第 37 手 · 4.1</title>
<style>:root{--board:url(${pic('cover')});${scenes}}
${read('design.css')}</style>
</head><body>
<header><div class="wrap head">${logo}
<nav aria-label="主导航"><a href="#cases">六大案例</a><a href="#method"><span>原力增长</span>方法论</a><a href="#reader">四维<span>价值</span>空间</a><a href="#brain">原力大脑</a></nav>
<a class="button headerbtn" href="#lab">做增长实验卡</a></div></header>
<main id="home">
<section class="hero"><div class="wrap"><div class="intro">
<div class="eyebrow">原力私董会　/　AI 原生探索革命</div>
<h1>找到你企业的<br><em>第 <strong>37</strong> 手</em></h1>
<p>老客来修旧物，怎么又买了新品？</p>
<p>用原力大脑比对订单和客户原话，发现增长机会。再做一个小实验，看客户是否愿意买单。</p>
<div class="actions"><a href="#cases" class="button gold">看六大实战案例</a><a href="#method" class="button outline">了解原力增长方法论</a></div>
</div></div></section>
<section class="wrap section" id="cases">
<div class="sectionhead"><div><div class="eyebrow">六大案例　/　企业共创与原力自营</div><h2>六个难题，六个第 37 手</h2></div>
<p>这个名字来自 AlphaGo 那步出人意料的棋。生意里的「第 37 手」，是有真实线索支持、值得小规模试一次的新做法。</p></div>
<div class="quick" aria-label="按经营难题选择案例">${cs.map(c=>`<a href="#${c.key}" data-story="${c.key}">${c.target}</a>`).join('')}</div>
<div class="gallery">${cs.map(gallery).join('\n')}</div>
<p class="fine">四个企业共创案例已匿名，另两个来自原力自营业务。配图为 AI 场景示意。各案例分别说明了已有证据和待验证的判断。</p>
</section>
<section id="method" class="section method"><div class="wrap">
<div class="sectionhead"><div><div class="eyebrow">AI 原生探索革命</div><h2>原力增长方法论</h2></div><p>AI 能很快写出一百条上新文案。原力增长用 AI 翻查订单，先追问老客上次为什么回来。这个答案，可能会改变你下一步要做的事。</p></div>
<div class="principles">${ideas.map(([name,ask,p,ex],i)=>`<div>
<div class="concept"><div aria-hidden="true" class="diagram fig${i}"><i></i><i></i><i></i><i></i></div><h3>${name}</h3></div><b>${ask}</b><p>${p}</p><div class="eg"><small>文化手作</small>${ex}</div></div>`).join('')}</div>
<div class="cyclehead"><h3>原力创业四周期</h3><span>从发现机会，到形成自己的经营壁垒</span></div>
<div class="steps">${seasons.map(([v,h,p,out])=>`<div><span>${v}</span><h3>${h}</h3><p>${p}</p><b>${out}</b></div>`).join('')}</div>
</div></section>
<section id="reader" class="reader"><div class="wrap">
<div class="readhead"><div><div class="eyebrow">拆解第 37 手</div><h2>四维价值空间图</h2></div><div id="switch" aria-label="选择案例">${switches}</div></div>
${cs.map(entry).join('\n')}</div></section>
<section id="brain" class="section brain"><div class="wrap">
<div class="sectionhead"><div><div class="eyebrow">AI 原生企业大脑</div><h2>原力大脑</h2></div><p>原力大脑用 AI 从企业授权的资料里找线索、提出不同解释。你和教练一起决定先试哪一种，再把结果和适用条件留下，供下一次经营决策使用。</p></div>
<div class="brainbody">
<div class="brainvisual"><img src="${pic('brain')}" width="1200" height="960" loading="lazy" alt="棋盘上一枚金色棋子，细密的光线从棋子向上交织成一颗大脑"><div class="loop"><span>经营资料</span><span>发现线索</span><span>实验验证</span><span>决策记忆</span></div></div>
<div class="braincase">
  <div class="brainlabel">案例演示<span class="withjs">选择一个行业，看原力大脑如何工作</span></div>
  <div class="withjs braintabs" role="group" aria-label="选择原力大脑演示案例">${buttons}</div>
  <div aria-live="polite">${cs.map(brainExample).join('')}</div>
</div></div>
</div></section>
<section class="lab" id="lab"><div class="wrap labgrid">
<div class="labintro"><div class="eyebrow">原力私董会　/　增长诊断</div><h2>带一个难题来，<br>带走一张增长实验卡。</h2>
<p>在私董会，你和教练一起决定先试哪一步，约定投入上限和停止条件。现在就选一个相似的难题，试做一张本周能用的实验卡。</p>
<div class="withjs"><fieldset><legend>眼前最想解决的问题</legend><div class="pain">${cs.map((c,i)=>`<button type="button" aria-pressed="${i===0}" data-pain="${i}">${c.pain}</button>`).join('')}</div></fieldset>
<fieldset><legend>目前走到哪一步了？</legend><div class="stage">${stages.map((s,i)=>`<button type="button" data-stage="${i}" aria-pressed="${i===0}">${s}</button>`).join('')}</div></fieldset>
<p class="meta">根据所选条件匹配案例示例，无需上传企业资料。</p></div>
</div>
<div class="result"><div id="plans" aria-live="polite">${cs.map((c,i)=>`<div class="planbook${i===0?' active':''}">${stages.map((_,j)=>labPlan(c,j)).join('')}</div>`).join('')}</div>
<div class="withjs tools"><button id="copy" class="button navy">复制实验卡</button><button id="save" class="button light">下载文本</button></div>
<p id="toast" role="status"></p><textarea id="manual" aria-label="手动复制实验卡" readonly hidden></textarea></div></div>
</section>
</main>
<footer><div class="wrap">${logo}<p>原力私董会　·　企业家体验版 4.1</p><a href="#home">回到顶部</a></div></footer>
<script>${read('actions.js')}</script></body></html>`;
assert.equal((main.match(/data:image\/webp;base64/g)||[]).length,8);
assert.equal((main.match(/<table /g)||[]).length,6);
assert.equal((main.match(/<section class="plan/g)||[]).length,18);
assert.equal((main.match(/data-dim=/g)||[]).length,24);
assert(!/https?:|file:|\.webp"/i.test(main) && !main.includes("$"+"{"));
const ids = Array.from(main.matchAll(/\sid="([^"]+)"/g),m=>m[1]);
assert.equal(ids.length,new Set(ids).size);
for (const [,id] of main.matchAll(/href="#([^"]+)"/g)) assert(ids.includes(id),'Missing #'+id);
const out=process.argv[2]||'docs';
assert(['docs','dist'].includes(out));
fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(out+'/index.html',main);
console.log('Built version 4.1',Buffer.byteLength(main),'bytes');
