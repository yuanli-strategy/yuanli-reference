'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),cs=require('./stories.js');
const read=file=>fs.readFileSync(file,'utf8');
const pic=name=>'data:image/webp;base64,'+fs.readFileSync('art/'+name+'.webp').toString('base64');
const dims=['人群','渠道','内容','产品'], level=['','待验证','有线索','有记录'];
const stages=['刚有想法','看到线索','已有行动记录'];
const icon=`<span class="sign" aria-hidden="true"><i></i></span>`;
const logo=`<a href="#home" class="logo" aria-label="原力增长 企业大脑 首页">${icon}<b>原力增长</b><span>企业大脑</span></a>`;
assert.equal(cs.length,6);
function gallery(c){
 return `<a href="#${c.key}" class="story" data-story="${c.key}">
  <div class="photo"><img alt="${c.alt}（AI 场景示意）" width="1360" height="851" src="${pic(c.art)}"><span>${c.role}　/　${c.name}</span></div>
  <div class="storybody"><div class="target">${c.target}</div><h3>${c.hook}</h3><p>${c.pitch}</p><div class="storyfoot">看这一手妙在哪<span aria-hidden="true">＋</span></div></div>
 </a>`
}
function heatmap(c){
 assert.equal(c.paths.length,3);
 return `<div class="map"><div class="maphead"><h3>四维价值空间热力图</h3><div class="legend">${[3,2,1].map(l=>`<span><i class="heat${l}"></i>${level[l]}</span>`).join('')}</div></div>
 <p class="meta">颜色表示证据进展。<span class="withjs">点选任一列，查看这条路径的依据。</span></p>
 <table aria-label="${c.name}的三条探索路径"><thead><tr><th scope="col">维度</th>${c.paths.map(([name],i)=>`<th scope="col"><button data-path="${i}" aria-pressed="${i===1}">${name}</button></th>`).join('')}</tr></thead>
 <tbody>${dims.map((dim,j)=>`<tr><th scope="row">${dim}</th>${c.paths.map(([path,items],i)=>{
 assert.equal(items.length,4);const n=Number(items[j].slice(-1)),txt=items[j].slice(0,-1);assert(level[n]);
 return `<td><button class="heat${n}" data-path="${i}" aria-pressed="${i===1}" aria-label="${path}，${dim}，${txt}，${level[n]}">${txt}<small>${level[n]}</small></button></td>`
 }).join('')}</tr>`).join('')}</tbody></table>
 <div class="insight" aria-live="polite">${c.paths.map(([name,,note],i)=>`<div class="pathnote${i===1?' active':''}"><b>${name}</b><p>${note}</p></div>`).join('')}</div></div>`;
}
function entry(c,i){
 const next=cs[(i+1)%cs.length];
 return `<article class="entry${i?'':' active'}" id="${c.key}" aria-label="${c.name}案例">
  <div class="openstory"><div class="thesis">
   <div class="eyebrow">${c.name}　/　第 37 手</div>
   <h3 class="storytitle" tabindex="-1">${c.move}</h3><p>${c.action}</p>
  </div><dl class="why"><div><dt>经营难题</dt><dd>${c.ask}</dd></div><div><dt>AI 发现的线索</dt><dd>${c.signal}</dd></div></dl></div>
  <div class="casemain">${heatmap(c)}
  <div class="value"><div><h3>这一步，改变了什么决策？</h3><p>${c.win}</p></div>
  <div><h4>目前能确认什么</h4><p>${c.limit}</p></div>
  <div class="measure"><h4>接下来，看哪些指标？</h4><p>${c.metric}</p></div>
  </div></div>
  <div class="take"><div><div class="kicker">换成你的企业</div><h3>${c.transfer}</h3></div><a href="#lab" class="button navy" data-model="${i}">借这一手做实验</a></div>
  <div class="endlinks"><a href="#cases">回到六个案例</a><a href="#${next.key}" data-story="${next.key}">下一案　${next.name}</a></div>
 </article>`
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
const main=`<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<meta name="description" content="原力增长企业大脑用 AI 整理经营线索，和你一起发现值得验证的增长机会。读六个真实案例，带走一张本周增长实验卡。">
<title>原力增长 · 企业大脑｜找到增长的第 37 手</title>
<style>${read('design.css').replace('COVER_IMG',pic('cover'))}</style>
</head><body>
<header><div class="wrap head">${logo}<nav aria-label="主导航"><a href="#cases">六个案例</a><a href="#reader">四维热力图</a><a href="#method">私董会共创</a></nav><a class="button headerbtn" href="#lab">体验增长诊断</a></div></header>
<main id="home">
<section class="hero"><div class="wrap"><div class="intro">
<div class="eyebrow">原力私董会　/　AI 原生探索革命</div>
<h1>找到你企业的<br><em>第 <strong>37</strong> 手</em></h1>
<p>顾客回来修旧物，为什么常常又买了新品？<br class="line">企业大脑用 AI 对照订单、对话和反馈，帮你发现意外的增长机会，再用一个小实验验证它。</p>
<div class="actions"><a href="#cases" class="button gold">看六个真实案例</a><a href="#lab" class="button outline">做我的增长实验卡</a></div>
</div></div></section>
<section class="wrap section" id="cases">
<div class="sectionhead"><div><div class="eyebrow">原力实战与企业共创</div><h2>六个案例，六种增长机会</h2></div>
<p>我们把出乎意料、又有经营线索支持的一步，叫作「第 37 手」。挑一个你也遇到过的难题，看看这一步从何而来。</p></div>
<div class="gallery">${cs.map(gallery).join('\n')}</div>
<p class="fine">四个企业共创案例已匿名，另两个来自原力自营业务。配图为 AI 场景示意，案例仅展示经营线索与验证方向。</p>
</section>
<section id="reader" class="reader"><div class="wrap">
<div class="readhead"><h2>拆解第 37 手</h2><div id="switch" aria-label="选择案例">${cs.map((c,i)=>`<a href="#${c.key}" data-story="${c.key}" ${i===0?'aria-current="true"':''}>${c.name}</a>`).join('')}</div></div>
${cs.map(entry).join('\n')}</div></section>
<section class="wrap section" id="method"><div class="sectionhead"><div><div class="eyebrow">原力增长 · 企业大脑</div><h2>带一个难题来，<br>带走一份验证方案。</h2></div><p>在私董会，AI 负责从你授权的资料中找线索、列出不同解释。你和教练一起决定先试哪一种，再用客户的实际行动判断要不要继续。</p></div>
<div class="steps">${[
 ['探索','哪里有反常的信号？','把订单和客户原话放在一起，找出意料之外的行为，画出人群、渠道、内容和产品的组合。','四维机会图'],
 ['验证','哪一个条件值得先改？','把新想法写成一个小实验。先约定看什么、投入多少、什么时候停。','本周实验卡'],
 ['放大','多做一次还划算吗？','在相似条件下复试，把成交、退换、服务投入和客户体验一起看。','投入与结果对照表'],
 ['复制','下次遇到什么情况能用？','企业大脑留下判断依据、失败经验和适用边界，供下一次经营会调取。','企业决策记录']
].map(([v,h,p,out])=>`<div><span>${v}</span><h3>${h}</h3><p>${p}</p><b>${out}</b></div>`).join('')}</div>
</section>
<section class="lab" id="lab"><div class="wrap labgrid">
<div class="labintro"><div class="eyebrow">一分钟增长诊断</div><h2>你的下一手，<br>从哪件事开始？</h2>
<p>选一个经营难题，再选你手上的证据。带走一张适合本周讨论的实验卡。</p>
<div class="withjs"><fieldset><legend>眼前最想解决的问题</legend><div class="pain">${cs.map((c,i)=>`<button type="button" aria-pressed="${i===0}" data-pain="${i}">${c.pain}</button>`).join('')}</div></fieldset>
<fieldset><legend>目前走到哪一步了？</legend><div class="stage">${stages.map((s,i)=>`<button type="button" data-stage="${i}" aria-pressed="${i===0}">${s}</button>`).join('')}</div></fieldset>
<p class="meta">按所选条件匹配示例，无需填写或上传企业资料。</p></div>
</div>
<div class="result"><div id="plans" aria-live="polite">${cs.map((c,i)=>`<div class="planbook${i===0?' active':''}">${stages.map((_,j)=>labPlan(c,j)).join('')}</div>`).join('')}</div>
<div class="withjs tools"><button id="copy" class="button navy">复制实验卡</button><button id="save" class="button light">下载文本</button></div>
<p id="toast" role="status"></p><textarea id="manual" aria-label="手动复制实验卡" readonly hidden></textarea></div></div>
</section>
</main>
<footer><div class="wrap">${logo}<p>原力私董会　·　企业家体验版</p><a href="#home">回到顶部</a></div></footer>
<script>${read('actions.js')}</script></body></html>`;
assert.equal((main.match(/data:image\/webp;base64/g)||[]).length,7);
assert.equal((main.match(/<table /g)||[]).length,6);
assert.equal((main.match(/<section class="plan/g)||[]).length,18);
assert(!/https?:|file:|\.webp"/i.test(main) && !main.includes("$"+"{"));
fs.mkdirSync('docs',{recursive:true});
fs.writeFileSync('docs/index.html',main);
console.log('Built',Buffer.byteLength(main),'bytes');
