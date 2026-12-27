const $=s=>document.querySelector(s);
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const src=n=>n==='show'?'img/show.jpg':'img/image'+n+([45,46,56].includes(n)?'.png':'.jpeg');
const pic=(n,t='',lazy=true)=>'<img '+(lazy?'loading="lazy"':'')+' src="'+src(n)+'" alt="'+t+'">';
const host=$('#homeview'),view=$('#caseview'),popup=$('#popup'),inside=$('#inside');
const ext=(l,txt,cls='textlink')=>'<a class="'+cls+'" target="_blank" rel="noopener noreferrer" href="'+l+'">'+txt+'</a>';
const backups=()=>ext(backup,'飞书视频备份','backup');
const titles=['头部定位 · 文化品牌','特色研训 · 效能提升','营业网点 · 空间场馆','助农兴商 · 一道真选','IP 打造 · 数字营销','年度回顾 · 系列推文','是秩序重构，还是旧瓶新酒？胡凌谈人工智能时代的信息规则','从“稗贩”之学探析晚明的文化世界 ——“沙之书”读书沙龙共读《家园与天下》','第九届中国智能媒体传播论坛 · 智能新闻生产与媒体组织变革'];
const paper=[22,23,24,25,26,27,62,65,66];
const art={
duck:'<span>发鸭</span>'+pic(49)+'<span>土豆</span>',porcelain:pic(81)+pic(82),pair:pic(34)+pic(35),posters:pic(77)+pic(79)+pic(80),
award:icon('twinkle')+'伤愁<span>京万红 · 学院奖优秀奖</span>',
live:'<svg viewBox="0 0 380 240"><g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><rect x="70" y="50" width="232" height="146" rx="18" fill="#fffdf5"/><path d="m144 15 40 35 60-31M107 196l-12 19m166-19 12 19M29 105l21 4m-14-33 17 13m-25 43 18-5"/><rect x="90" y="68" rx="13" width="192" height="109" fill="#ffe269"/></g><text x="186" text-anchor="middle" y="139" font-size="40" font-weight="900" fill="currentColor">一道真选</text><g transform="rotate(12,300,65)"><rect x="247" y="30" width="100" height="43" rx="20" fill="#f24941"/><text x="297" y="59" text-anchor="middle" fill="white" font-size="23" font-weight="900">• LIVE</text></g></svg>'};
function thumb(n){return art[n]?'<div class="art '+(n==='duck'?'duckart':n)+'">'+art[n]+'</div>':n==='show'?'<img src="img/show.jpg" alt="" style="object-position:50% 73%">':pic(n)}
let filter=0,previous=null,focusItem='',playing=-1;
$('#jobs').innerHTML=jobs.map(([place,role,info],i)=>'<details '+(!i?'open':'')+'><summary><span>'+place+'</span><small>'+role+'</small></summary><p>'+info+'</p></details>').join('');
$('#filters').innerHTML=cat.map((c,i)=>'<button data-cat="'+i+'">'+c+'</button>').join('');
function showCards(){
document.querySelectorAll('[data-cat]').forEach((el,i)=>el.setAttribute('aria-pressed',filter===i));
$('#cards').innerHTML=works.filter(w=>!filter||w[1]===filter).map(([id,c,n,line,img,v],i)=>'<a href="#project/'+id+'" class="card" style="animation-delay:'+Math.min(i*45,230)+'ms"><div class="cover">'+thumb(img)+(v?'<span class="badge">'+icon('play')+v+' 条视频</span>':'')+'</div><h3>'+n+'</h3><p>'+line+'</p></a>').join('')}
showCards();
function segment([k,...d]){
 switch(k){
 case 'films':return '<section class="films films'+d.length+'">'+d.map(i=>{const [name,im,time,desc]=videos[i];return '<button data-film="'+i+'"><div class="filmimg">'+pic(im,name)+'<span class="circle">'+icon('play')+'</span><small>'+time+'</small></div><b>'+name+'</b><p class="mediaCaption">'+desc+'</p></button>'}).join('')+'</section><div class="backuprow">'+backups()+'</div>';
 case 'stats':return '<div class="stats">'+d.map(([a,b])=>'<div><b>'+a+'</b><span>'+b+'</span></div>').join('')+'</div>';
 case 'images':case 'receipts':return '<div class="gallery count'+d.length+' '+k+'">'+d.map(([i,label])=>'<figure><button data-img="'+i+'" aria-label="放大图像 '+label+'">'+pic(i,label)+'</button><figcaption>'+label+'</figcaption></figure>').join('')+'</div>';
 case 'copy':return '<section class="prose"><h3>'+d[0]+'</h3><p>'+d[1]+'</p></section>';
 case 'quote':return '<blockquote>'+d[0]+(d[1]?'<cite>'+d[1]+'</cite>':'')+'</blockquote>';
 case 'link':return ext(d[0],d[1]);
 case 'press':return '<div class="press '+(d.length>1?'multi':'')+'">'+d.map(i=>ext(wechat[i],pic(paper[i])+'<span><b>'+titles[i]+'</b><em>阅读原文</em></span>','article')).join('')+'</div>';
 }}
function route(){
 if(popup.open)popup.close();
 const id=location.hash.slice(1)||'home',i=works.findIndex(w=>id==='project/'+w[0]);
 host.hidden=i>=0;view.hidden=i<0;
 if(i>=0){
 const [slug,c,name,line,img,v,intro,...sections]=works[i],next=works[(i+1)%works.length];
 document.title=name+' · 姜卓雅作品集';
 view.innerHTML='<a class="indexlink" href="#works">'+icon('grid')+'返回作品</a><div class="caseintro"><small>'+cat[c]+'　 /　'+line+'</small><h2 tabindex="-1">'+name+'</h2><p>'+intro+'</p></div>'+sections.map(segment).join('')+'<div class="detailnav"><a href="#works">全部作品</a><a href="#project/'+next[0]+'">下一个项目　'+next[2]+'</a></div>';
 scrollTo(0,0);view.querySelector('h2').focus({preventScroll:true});previous=slug;
 }else{
 document.title='姜卓雅 · 内容运营与创意策划作品集';view.innerHTML='';
 if(id==='works'&&previous&&focusItem){const a=document.querySelector('.card[href="#project/'+focusItem+'"]');if(a){a.focus({preventScroll:true});a.scrollIntoView({block:'center'})}else $('#works').scrollIntoView()}
 else if(id==='works'||id==='about'){document.getElementById(id).scrollIntoView({behavior:previous?'instant':'smooth'})}
 else scrollTo({top:0,behavior:previous?'instant':'smooth'});previous=null;focusItem='';
 }
 active();
}
function active(){
 const here=!view.hidden?'works':($('#about').getBoundingClientRect().top<innerHeight*.48?'about':$('#works').getBoundingClientRect().top<innerHeight*.42?'works':'home');
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+here))}
addEventListener('scroll',active,{passive:true});addEventListener('hashchange',route);history.scrollRestoration='manual';route();
function openModal(cls,html,label){
 popup.className=cls;popup.setAttribute('aria-label',label);inside.innerHTML=html;
 if(!popup.open){popup.showModal();document.body.classList.add('lock')}popup.scrollTop=0;
}
function play(i){
 if(i<0||i>=videos.length)return;
 let old=$('#inside video');if(old)old.pause();playing=i;
 openModal('movie','<div class="watch"><div class="screen"><video controls playsinline preload="metadata" poster="'+src(videos[i][1])+'" src="video/'+(i+1)+'.mp4" aria-label="'+videos[i][0]+'"></video></div><div class="queue"><h2>视频作品集</h2><div class="tracks">'+videos.map(([name,im,time],j)=>'<button aria-pressed="'+(i===j)+'" data-film="'+j+'">'+pic(im)+'<span>'+name+'</span><small>'+time+'</small></button>').join('')+'</div><div class="footplay">'+backups()+'</div></div></div>',videos[i][0]);
 const video=inside.querySelector('video');video.addEventListener('error',()=>{inside.querySelector('.screen').innerHTML='<div>视频暂时无法加载　'+backups()+'</div>'});video.play().catch(()=>{});
 const selected=inside.querySelector('[aria-pressed=true]');selected.scrollIntoView({block:'nearest',inline:'nearest'});
}
function contact(){openModal('address','<img src="mark.svg" width="48" alt=""><h2>联系姜卓雅</h2><p>上海大学 · 新闻传播学硕士在读</p><a class="email" href="mailto:1278507359@qq.com">1278507359@qq.com</a><button class="primary" id="copy">复制邮箱</button><p aria-live="polite" id="notice"></p>','联系姜卓雅')}
function zoom(n){const label=document.querySelector('[data-img="'+n+'"] img').alt;openModal('lightbox','<div class="zoomarea"><button aria-label="切换图片大小" class="zoom">'+pic(n,label,false)+'</button></div><div class="caption">'+label+'</div>',label)}
popup.addEventListener('close',()=>{document.body.classList.remove('lock');playing=-1;inside.innerHTML=''});
popup.addEventListener('click',e=>{if(e.target===popup||e.target.closest('.x'))popup.close()});
document.addEventListener('click',async e=>{
 const el=e.target.closest('button,a');if(!el)return;
 const d=el.dataset;
 if(el.classList.contains('card')){focusItem=el.hash.split('/')[1];if(location.hash!=='#works') history.replaceState(null,'','#works')}
 if(el.matches('nav a,.brand,.actions a')&&el.hash===location.hash){e.preventDefault();document.getElementById(el.hash.slice(1)).scrollIntoView({behavior:'smooth'})}
 if(d.cat!==undefined){filter=+d.cat;showCards();if($('#works').getBoundingClientRect().top<0)$('#works').scrollIntoView()}
 if(d.film!==undefined)play(+d.film);if(d.img)zoom(+d.img);if('contact'in d)contact();
 if(el.id==='photos'){const p=$('.portrait'),first=p.src.includes('image8.jpeg');p.src=src(first?91:8);p.alt=first?'姜卓雅在汉口':'姜卓雅在湖边';el.classList.remove('swap');void el.offsetWidth;el.classList.add('swap')}
 if(el.classList.contains('zoom'))el.classList.toggle('full');
 if(el.id==='copy'){try{await navigator.clipboard.writeText('1278507359@qq.com');el.textContent='邮箱已复制'}catch{const r=document.createRange();r.selectNodeContents($('.email'));let s=getSelection();s.removeAllRanges();s.addRange(r);$('#notice').textContent=document.execCommand('copy')?'邮箱已复制':'请复制选中的邮箱地址'}}
});
