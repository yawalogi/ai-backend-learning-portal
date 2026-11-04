const p=window.PORTAL;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=url=>typeof url==='string'&&(/^(https:\/\/|downloads\/)/.test(url))&&!url.includes('..');
const link=(url,label)=>safe(url)?'<a class="button" '+(url.startsWith('downloads/')?'download ':'')+'href="'+esc(url)+'">'+esc(label)+'</a>':'<button disabled>'+esc(label)+' · 準備中</button>';
document.querySelector('#navigation').innerHTML='<a href="#benefits"><span>受講特典</span>まとめて読む</a>'+p.lessons.map(l=>'<a href="#'+l.id+'"><span>第'+l.number+'回</span>'+esc(l.nav)+'</a>').join('');
document.querySelector('#downloads').innerHTML=['pdf','epub'].map(f=>'<div class="download">'+link(p.bonus[f]?.url,f.toUpperCase()+'をダウンロード')+'<p>'+(f==='pdf'?'レイアウトを保って読む・印刷する方向け':'対応する電子書籍アプリで読む方向け')+'</p>'+(p.bonus[f]?.size?'<p>'+esc(p.bonus[f].size)+'</p>':'')+'</div>').join('');
document.querySelector('#edition').textContent=p.bonus.version?'教材の版：'+p.bonus.version:'配布ファイルは準備中です。公開時に版・更新日をお知らせします。';
const date=s=>new Intl.DateTimeFormat('ja-JP',{year:'numeric',month:'long',day:'numeric',weekday:'short',timeZone:'Asia/Tokyo'}).format(new Date(s+'T12:00:00+09:00'));
document.querySelector('#lessons').innerHTML=p.lessons.map(l=>'<section class="lesson" id="'+l.id+'"><span class="number">THEME '+String(l.number).padStart(2,'0')+'</span><h2>'+esc(l.title)+'</h2><div class="sessions">'+[['lecture','講義編'],['review','実践・レビュー編']].map(([k,t])=>'<div class="session"><strong>'+t+'</strong>　'+date(l[k].date)+'<span class="status">'+esc(l[k].status)+'</span>'+(safe(l[k].url)?'<p>'+link(l[k].url,'アーカイブ動画')+'</p>':'')+'</div>').join('')+'</div><p class="muted">動画・資料・復習ポイント：'+esc(l.editorialStatus)+'</p>'+(safe(l.materials)?link(l.materials,'資料ダウンロード'):'')+'</section>').join('');
function update(){let id='benefits';document.querySelectorAll('main section').forEach(s=>{if(s.getBoundingClientRect().top<160)id=s.id});if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)id=p.lessons.at(-1).id;document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
function followHash(){let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}if(!id)return;const target=document.getElementById(id);if(!target)return;target.scrollIntoView({block:'start',behavior:'auto'});update()}
function onPortalReady(){followHash();update()}
addEventListener('scroll',update,{passive:true});
addEventListener('hashchange',followHash);
document.addEventListener('portal:ready',onPortalReady);
if(!document.documentElement.classList.contains('portal-locked'))onPortalReady();
else update();
