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
assert(cs.every(c=>c.story&&c.status&&c.proof));
assert.deepEqual(cs.map(c=>c.key),Object.keys(examples));
const scenes = cs.map(c=>`--pic-${c.key}:url(${pic(c.art)});`).join('');
const switches = cs.map((c,i)=>`<a href="#${c.key}" data-story="${c.key}" ${i===0?'aria-current="true"':''}>${c.name}</a>`).join('');
const buttons = cs.map((c,i)=>`<button type="button" data-brain="${i}" aria-pressed="${!i}">${c.name}</button>`).join('');
function gallery(c){
 const v=examples[c.key];
 return `<a href="#${c.key}" class="story" data-story="${c.key}">
  <div class="photo" style="--shot:var(--pic-${c.key})"><div role="img" aria-label="${c.alt}（AI 场景示意）"></div><span>${c.name} <small>${c.role}</small></span></div>
  <div class="storybody"><div class="target">${c.target}<span class="casestatus">${c.status||'真实探索'}</span></div><h3>${c.hook}</h3><p>${c.pitch}</p><div class="caseproof">${c.proof}</div><div class="storyfoot"><span>读懂第 37 手 · ${v.after}</span><i aria-hidden="true">＋</i></div></div>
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
 const next=cs[(i+1)%cs.length], v=examples[c.key];
 const questions=c.key==='talent'?['找谁','去哪找','怎么聊','给什么机会']:c.key==='return'?['关注谁','在哪观察','怎么引导','改什么']:['卖给谁','在哪遇见','说什么','提供什么'];
 assert.equal(v.rows.length,4);
 return `<article class="entry${i?'':' active'}" id="${c.key}" aria-label="${c.name}案例">
  <div class="openstory">
    <div class="thesis" style="--shot:var(--pic-${c.key})">
      <div class="eyebrow">${c.name}　/　${c.target}</div>
      <h3 class="storytitle" tabindex="-1">${c.move}</h3>
    </div>
    <div class="why"><div class="casechapter"><span class="casestatus">${c.status||'真实探索'}</span><h4>真实故事</h4><p>${c.story||c.pitch}</p></div><dl><div><dt>真正的经营问题</dt><dd>${c.ask}</dd></div></dl></div>
  </div>
  <div class="comparison">
    <div class="comparepane">
      <h3>一张图看懂：价值空间怎么变了？</h3>
      <p class="meta">比较原来的经营逻辑和新发现的价值组合。<span class="withjs">点选任意一行，展开这一维的启发。</span></p>
      <div class="colheads" aria-hidden="true"><span>四维对照</span><div><small>原来的视角</small>${v.before}</div><div><small>新的价值组合</small>${v.after}</div></div>
      <div class="choices" role="group" aria-label="${c.name}四维对照">
      ${v.rows.map(([old,alt],j)=>`<button class="dimension" data-dim="${j}" aria-pressed="${j===v.focus}" aria-controls="${c.key}-tip-${j}">
        <span class="dimensionname"><i aria-hidden="true" class="glyph g${j}"></i><b>${dims[j]}</b><small>${questions[j]}</small></span>
        <span><span class="sr">${v.before}</span>${old}</span>
        <span><span class="sr">${v.after}</span>${alt}</span>
      </button>`).join('')}</div>
      <div class="try" aria-live="polite">${v.rows.map((r,j)=>`<div id="${c.key}-tip-${j}" class="hint${j===v.focus?' active':''}"><b>${questions[j]}？</b>${r[2]}</div>`).join('')}</div>
    </div>
    <div class="decision"><div><div class="eyebrow">第 37 手 · 技能迁移</div><h3>${v.after}</h3><p>${c.win}</p><h4 class="nextstep">接下来可以怎样验证？</h4><p>${c.action}</p></div>
     <dl><div><dt>已有证据</dt><dd>${v.known}</dd></div><div><dt>还要验证</dt><dd>${v.unknown}</dd></div><div><dt>看哪些结果</dt><dd>${c.metric}</dd></div></dl>
    </div>
  </div>
  <details class="research"><summary>查看四维热力图与判断依据</summary><div class="casemain">${heatmap(c)}
    <div class="value"><div><h3>为什么要看四个维度？</h3><p>人群决定价值为谁而生，渠道决定能否遇见，内容表达价值，产品兑现价值。四者一起看，才不容易把局部优化误当成新机会。</p></div>
    <div><h4>证据的边界</h4><p>${c.limit}</p></div><div class="measure"><h4>还有哪种可能？</h4><p>${c.counter}</p></div></div></div>
  </details>
  <div class="take"><div><div class="kicker">给企业家同学的启发</div><h3>${c.transfer}</h3></div><div class="takeactions"><a href="#brain" data-model="${i}" class="see">看原力大脑怎么分析</a><a href="#lab" class="button navy" data-model="${i}">借这一手做实验</a></div></div>
  <div class="endlinks"><a href="#cases">回到六大案例</a><a href="#${next.key}" data-story="${next.key}">下一案　${next.name}</a></div>
 </article>`;
}
function brainExample(c,i){
 const v=examples[c.key];
 return `<div class="record${i?'':' active'}"><h3>${c.name}<span> / </span>${c.target}</h3>
   <dl>${[['链接什么',v.source],['看见什么',v.clue],['如何证伪',c.counter],['沉淀什么',v.memory]].map(([name,s])=>`<div><dt>${name}</dt><dd>${s}</dd></div>`).join('')}</dl>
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
 ['借势合力','大趋势遇上非对称优势，机会才属于你。','借四势（对的人群、渠道、内容、产品），合三力（非对称优势、非理性痴迷、非线性回报）。不是追任何风口，而是找到最适合你的价值空间。','文化造物：从长期积累的文化材料、东方审美与工艺中，看见用户主动求购的需求。'],
 ['四维价值空间','不要只问怎么多卖一件，先问能否换一种价值组合。','同样的能力，换一群人、一个渠道、一种内容表达或一个产品形态，就可能打开截然不同的需求。用四维组合寻找高需求、低竞争、厚利润、强匹配。','原力人才：不在人都挤的招聘网站里重复竞争，去公开作品、项目社区寻找高潜力人才。'],
 ['贝叶斯第 37 手','真正聪明的一手，要靠证据刷新判断。','先保留多个解释，再主动找反例。真实购买、留存、退款、成本等证据到来，才更新对机会的判断。','原力生活：大量 AI 创意未能通过现实证据门，转向真实泰语评论和在售商品连续观察。']
];
const seasons = [
 ['命里头的钱','借势合力','在趋势、人群与自身非对称优势的交集里寻找超级机会。','机会地图'],
 ['心里头的钱','品类独创','围绕真实需求重组产品体验，以购买行为检验独创品类。','增长实验卡'],
 ['锅里头的钱','链路创新 · 模式升维','连接获客、成交、交付三链，算清新增客户的净贡献，再聚焦放大。','单笔利润账'],
 ['碗里头的钱','壁垒锁定','把品牌、结果付费、用户习惯、数据飞轮沉淀为长期资产。','企业决策记录']
];
const main=`<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<meta name="description" content="从六个经营难题看懂原力增长方法论与原力大脑。用四维价值空间图探索自己的第 37 手，带走一张本周增长实验卡。">
<title>原力增长 · 企业大脑｜找到你企业的第 37 手 · 4.2</title>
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
<p>一块旧木，可以是废料，也可以是一件独创品类。</p>
<p>AI 不只是帮你把已有事情做得更快。原力增长与原力大脑，帮助你从真实业务中发现以前看不见的价值空间。</p>
<div class="actions"><a href="#cases" class="button gold">看六大实战案例</a><a href="#method" class="button outline">了解原力增长方法论</a></div>
</div></div></section>
<section class="wrap section" id="cases">
<div class="sectionhead"><div><div class="eyebrow">六大案例　/　企业共创与原力自营</div><h2>六个真实案例，六种价值创新</h2></div>
<p>第 37 手来自 AlphaGo 那步出人意料的棋。企业的第 37 手，是重新看见别人没有看见的价值：有的已发生，有的正从真实信号中长出。</p></div>
<div class="quick" aria-label="按经营难题选择案例">${cs.map(c=>`<a href="#${c.key}" data-story="${c.key}">${c.target}</a>`).join('')}</div>
<div class="gallery">${cs.map(gallery).join('\n')}</div>
<p class="fine">四个企业共创案例采用匿名叙事，另两个来自原力自营业务。隐去未获公开授权的数据和个人信息；配图均为 AI 场景示意，并非现场照片。</p>
</section>
<section id="method" class="section method"><div class="wrap">
<div class="sectionhead"><div><div class="eyebrow">AI 原生探索革命</div><h2>原力增长方法论</h2></div><p>效率革命是在原来的路上走得更快；探索革命是重新发现一条更值得走的路。原力增长把创业看成持续探索、验证、放大的科学过程。</p></div>
<div class="principles">${ideas.map(([name,ask,p,ex],i)=>`<div>
<div class="concept"><div aria-hidden="true" class="diagram fig${i}"><i></i><i></i><i></i><i></i></div><h3>${name}</h3></div><b>${ask}</b><p>${p}</p><div class="eg"><small>真实案例</small>${ex}</div></div>`).join('')}</div>
<div class="cyclehead"><h3>原力创业四周期</h3><span>从找到命里头的钱，到锁定碗里头的钱</span></div><div class="threeaxe"><strong>原力增长三板斧贯穿四周期</strong><div><span>探索 <small>发现可能的价值</small></span><span>验证 <small>用真实结果筛选</small></span><span>放大 <small>把有效机制做深</small></span></div></div>
<div class="steps">${seasons.map(([v,h,p,out])=>`<div><span>${v}</span><h3>${h}</h3><p>${p}</p><b>${out}</b></div>`).join('')}</div>
</div></section>
<section id="reader" class="reader"><div class="wrap">
<div class="readhead"><div><div class="eyebrow">拆解第 37 手</div><h2>四维价值空间图</h2><p class="readerintro">选一个你熟悉的行业，从真实故事出发，看看人、渠道、内容、产品的组合如何变化。</p></div><div id="switch" aria-label="选择案例">${switches}</div></div>
${cs.map(entry).join('\n')}</div></section>
<section id="brain" class="section brain"><div class="wrap">
<div class="sectionhead"><div><div class="eyebrow">AI 原生企业大脑</div><h2>原力大脑</h2></div><p>不是普通聊天机器人，也不只是资料库。原力大脑把企业的经营信息、用户原话、方法论和外部研究放在一起，探索新的价值组合；再把真实实验结果沉淀为企业自己的认知资产。</p></div>
<div class="brainbody">
<div class="brainvisual"><img src="${pic('brain')}" width="1200" height="960" loading="lazy" alt="棋盘上一枚金色棋子，细密的光线从棋子向上交织成一颗大脑"><div class="loop"><span>真实业务</span><span>价值探索</span><span>证据验证</span><span>认知复利</span></div></div>
<div class="braincase">
  <div class="brainlabel">案例演示<span class="withjs">切换案例，看如何从业务证据走向判断</span></div>
  <div class="withjs braintabs" role="group" aria-label="选择原力大脑演示案例">${buttons}</div>
  <div aria-live="polite">${cs.map(brainExample).join('')}</div>
</div></div>
<div class="brainnote">本页是基于真实案例的脱敏固定示例，用来展示原力大脑的分析思路；不会在线读取企业账户，也不会现场生成 AI 判断。</div>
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
<footer><div class="wrap">${logo}<p>原力私董会　·　企业家体验版 4.2</p><a href="#home">回到顶部</a></div></footer>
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
console.log('Built version 4.2',Buffer.byteLength(main),'bytes');
