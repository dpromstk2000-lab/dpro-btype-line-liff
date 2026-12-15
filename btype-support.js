/* R13C entry: no API or credential access. */
(()=>{'use strict';
const opts=window.BTYPE_R13_ENTRY;if(!opts)return;
const roles=['owner','ipad','staff','member'];const button=document.createElement('button');button.type='button';button.className='r13-entry';button.textContent='？ 操作サポート';button.setAttribute('aria-haspopup','dialog');
const modal=document.createElement('dialog');modal.className='r13-modal';modal.setAttribute('aria-labelledby','r13-title');
modal.innerHTML='<div class="r13-head"><h2 id="r13-title">操作サポート</h2><button type="button" class="r13-close">閉じる ×</button></div><p>目的に合わせてお選びください。</p><div class="r13-cards"><a class="r13-card blue" target="_blank" rel="noopener noreferrer"><strong>役割別操作ガイド</strong><span>調べる｜必要な業務の手順を確認</span><small>別タブで開く ↗</small></a><button type="button" class="r13-card green"><strong>体験型チュートリアル</strong><span>覚える｜実際の画面で操作を学ぶ</span><small></small></button><a class="r13-card yellow" target="_blank" rel="noopener noreferrer"><strong>印刷用操作マニュアル</strong><span>印刷する｜かんたん操作・詳細操作</span><small>別タブで開く ↗</small></a></div><p class="r13-note"></p>';
document.body.append(modal);let trigger;
function role(){let r=typeof opts.role==='function'?opts.role():opts.role;return roles.includes(r)?r:'owner'}
function mount(){let nodes=opts.nav.map(sel=>document.querySelector(sel)).filter(Boolean);let nav=nodes.find(n=>n.getClientRects().length&&getComputedStyle(n).display!=='none')||nodes[0];if(nav&&button.parentElement!==nav)nav.append(button);if(nav&&nav.lastElementChild!==button)nav.append(button)}
button.addEventListener('click',()=>{trigger=button;const r=role();modal.querySelector('.blue').href='btype-operation-guide.html?role='+r;modal.querySelector('.yellow').href='btype-support-print.html?role='+r;modal.querySelector('.green small').textContent=opts.start?'この画面で開始':'独立公開DEMOを別タブで開く ↗';modal.querySelector('.r13-note').textContent=opts.start?'独立DEMOの架空データで画面移動のみ案内します。':r==='ipad'?'受付iPadの操作ガイド・印刷は専用版です。体験は独立管理者DEMOの出欠・送迎（代替）です。':'独立DEMOの架空データを使用します。本番画面の入力内容は保持します。';modal.showModal();modal.querySelector('.r13-close').focus()});
modal.querySelector('.r13-close').onclick=()=>modal.close();modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});modal.addEventListener('close',()=>{if(trigger?.isConnected)trigger.focus({preventScroll:true})});
for(const a of modal.querySelectorAll('a'))a.addEventListener('click',()=>modal.close());
modal.querySelector('.green').onclick=()=>{const r=role();modal.close();if(opts.start)opts.start();else window.open('owner-demo.html?role='+(r==='ipad'?'owner':r)+'&support=1'+(r==='ipad'?'&view=operations':''),'_blank','noopener,noreferrer')};
mount();addEventListener('resize',mount);new MutationObserver(()=>mount()).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
})();
