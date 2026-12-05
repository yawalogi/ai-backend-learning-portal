const p=window.PORTAL;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=url=>typeof url==='string'&&(/^(https:\/\/|downloads\/)/.test(url))&&!url.includes('..');
const link=(url,label)=>safe(url)?'<a class="button" '+(url.startsWith('downloads/')?'download ':'')+'href="'+esc(url)+'">'+esc(label)+'</a>':'<button disabled>'+esc(label)+' · 準備中</button>';
document.querySelector('#navigation').innerHTML='<a href="#benefits"><span>受講特典</span>まとめて読む</a>'+p.lessons.map(l=>'<a href="#'+l.id+'"><span>第'+l.number+'回</span>'+esc(l.nav)+'</a>').join('');
document.querySelector('#downloads').innerHTML=['pdf','epub'].map(f=>'<div class="download">'+link(p.bonus[f]?.url,f.toUpperCase()+'をダウンロード')+'<p>'+(f==='pdf'?'レイアウトを保って読む・印刷する方向け':'対応する電子書籍アプリで読む方向け')+'</p>'+(p.bonus[f]?.size?'<p>'+esc(p.bonus[f].size)+'</p>':'')+'</div>').join('');
document.querySelector('#edition').textContent=p.bonus.version?'教材の版：'+p.bonus.version:'配布ファイルは準備中です。公開時に版・更新日をお知らせします。';
const date=s=>new Intl.DateTimeFormat('ja-JP',{year:'numeric',month:'long',day:'numeric',weekday:'short',timeZone:'Asia/Tokyo'}).format(new Date(s+'T12:00:00+09:00'));
function renderSession(session, title) {
  const video = session.videoNote
    ? '<p>' + esc(session.videoNote) + '</p>'
    : safe(session.url) ? '<p>' + link(session.url, session.videoLabel || 'YouTubeで視聴') + '</p>' : '';
  return '<div class="session"><strong>' + title + '</strong>　' + date(session.date)
    + '<span class="status">' + esc(session.status) + '</span>' + video + '</div>';
}

function renderSlide(point, lesson) {
  if (!point.slide) return '';
  const image = 'assets/' + encodeURIComponent(lesson.id) + '/slide-' + Number(point.slide) + '.png';
  return `<div><h4>キースライド</h4><figure>
    <a href="${image}" aria-label="スライド${point.slide}を原寸で開く"><img src="${image}" alt="${esc(point.caption)}" width="1200" height="900" loading="lazy"></a>
    <figcaption>投影スライド ${point.slide} · 原寸で見るには画像を選択</figcaption>
  </figure></div>`;
}

function renderPoint(point, lesson) {
  const points = lesson.points;
  const related = points.find(other => other.id === point.related);
  const backlinks = points.filter(other => other.related === point.id && other !== related);
  const returnLinks = backlinks.map(other =>
    '<p><a href="#' + esc(other.id) + '">' + esc(other.title) + '</a></p>').join('');
  return `<article class="study-point" id="${esc(point.id)}">
    <h3>${esc(point.title)}</h3>
    <div class="study-columns${point.slide ? '' : ' study-text'}">
      ${renderSlide(point, lesson)}
      <div><h4>講師の言葉から</h4><p>${esc(point.lead)}</p>
        <details><summary>もっと読む</summary>${point.more.map(text => '<p>' + esc(text) + '</p>').join('')}</details></div>
      <div><h4>関連する学び</h4><a href="#${esc(related.id)}">${esc(related.title)}</a><p>${esc(point.reason)}</p>${returnLinks}</div>
    </div></article>`;
}

function renderAudio(episodes) {
  if (!episodes?.length) return '';
  return '<div class="lesson-audio"><h3>仕事の進め方Plus</h3><ul>'
    + episodes.map(episode => '<li><span class="muted">' + esc(episode.label)
      + '</span><br><a href="' + esc(episode.url) + '">' + esc(episode.title)
      + '</a></li>').join('')
    + '</ul></div>';
}

function renderStudy(lesson) {
  if (!lesson.points.length) return '';
  return '<div class="lesson-study"><p>' + esc(lesson.intro) + '</p>'
    + '<p class="muted">「講師の言葉から」は、当日の説明を復習用に編集したものです。</p>'
    + lesson.points.map(point => renderPoint(point, lesson)).join('')
    + '<h3>この回がつなぐもの</h3><p>' + esc(lesson.connection) + '</p></div>';
}

document.querySelector('#lessons').innerHTML = p.lessons.map(l =>
  '<section class="lesson" id="' + l.id + '"><span class="number">THEME '
  + String(l.number).padStart(2, '0') + '</span><h2>' + esc(l.title) + '</h2><div class="sessions">'
  + renderSession(l.lecture, '講義編') + renderSession(l.review, '実践・レビュー編')
  + '</div><p class="muted">要点まとめ：' + esc(l.editorialStatus) + '</p>'
  + (safe(l.materials) ? link(l.materials, '資料フォルダを開く') : '')
  + renderAudio(l.audio) + renderStudy(l) + '</section>').join('');

function update(){let id='benefits';document.querySelectorAll('main section').forEach(s=>{if(s.getBoundingClientRect().top<160)id=s.id});if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)id=p.lessons.at(-1).id;document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
function followHash(){let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}if(!id)return;const target=document.getElementById(id);if(!target)return;target.scrollIntoView({block:'start',behavior:'auto'});update()}
function onPortalReady(){followHash();update()}
addEventListener('scroll',update,{passive:true});
addEventListener('hashchange',followHash);
document.addEventListener('portal:ready',onPortalReady);
if(!document.documentElement.classList.contains('portal-locked'))onPortalReady();
else update();
