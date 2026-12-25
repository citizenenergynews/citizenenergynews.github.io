
(function(){
var L=(window.SEN_L||'KO');
var D={KO:['일','월','화','수','목','금','토'],JA:['日','月','火','水','木','金','土'],ZH:['日','一','二','三','四','五','六'],EN:['Sun','Mon','Tue','Wed','Thu','Fri','Sat']};
var TAG={KO:'우리 손으로 만드는 에너지전환 현장 소식',JA:'私たちの手でつくるエネルギー転換の現場ニュース',ZH:'我们亲手打造的能源转型一线新闻',EN:'On-the-ground energy transition news, made by our own hands'};
var FOOT={KO:'시민주도 에너지 전환·햇빛소득마을·사회연대경제 전문 매체',JA:'市民主導のエネルギー転換・日差し所得村・社会連帯経済の専門メディア',ZH:'市民主导能源转型 · 阳光收入村 · 社会连带经济专业媒体',EN:'Citizen-led energy transition · Sunlight Income Villages · Social and solidarity economy'};
var HL={KO:'ko',JA:'ja',ZH:'zh-CN',EN:'en'};
function set(l){L=l;document.documentElement.setAttribute('data-l',l);document.documentElement.lang=HL[l];try{localStorage.setItem('sen-lang',l)}catch(e){}
 var d=new Date(),t=document.getElementById('today');if(t)t.textContent=d.getFullYear()+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+String(d.getDate()).padStart(2,'0')+' ('+D[l][d.getDay()]+')';
 var g=document.getElementById('tagline');if(g)g.textContent=TAG[l];var f=document.getElementById('foot-txt');if(f)f.textContent=FOOT[l];
 var bs=document.querySelectorAll('#langs [data-l]');for(var i=0;i<bs.length;i++)bs[i].classList.toggle('on',bs[i].getAttribute('data-l')===l);
 var tt=document.querySelector('[data-title-'+l.toLowerCase()+']');if(tt)document.title=tt.getAttribute('data-title-'+l.toLowerCase());}
document.addEventListener('click',function(e){var b=e.target.closest('#langs button'),l=b&&b.getAttribute('data-l');if(!l)return;
 if('ZH'.indexOf(l)>=0)location.href='/'+l.toLowerCase()+'/';else set(l)});  /* 261225 쉬는 언어판은 '준비 중' 쪽으로 */
set(L);
})();

// 방문자 집계(구글 애널리틱스)
(function(){var id='G-CC8TZ9T7TV';var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(s);
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',id);gtag('config','G-FRN7DSNL76');})();  // 261112 사용자 계정 GA 추가(기존 CC8T는 다른 계정 것이라 유지)
// 기사 쪽 단추 (261223 사용자 "다 반영해줘") — 제목 아래 듣기·요약 카드·공유, 기사 끝 반응 3가지(옛 '공감' 하나를 나눔 — 무엇을 더 쓸지 고르는 자료)
// 반응 수는 abacus.jasoncameron.dev 무료 카운터(이름은 64자까지 — 첫 반응은 옛 공감 수를 이어 씀), 한 사람 한 번은 브라우저에 기억
(function(){var a=document.querySelector('.acts');if(!a)return;
var id=a.getAttribute('data-id'),num=id.split('_')[0],NS='https://abacus.jasoncameron.dev/';
function lang(){return document.documentElement.getAttribute('data-l')||'KO'}
function url(){return location.origin+location.pathname}  /* 261119 언어별 주소 — 주소에 언어가 들어 있음 */
function first(s){var x=document.querySelector(s);return x?(x.firstChild&&x.firstChild.nodeValue||x.textContent).trim():''}  /* 그 칸의 첫 글자 덩어리(뒤에 붙은 배지·링크 빼고) */
var RK=[id.length>64?'r1-'+num:id,'r2-'+num,'r3-'+num],RS=['sen-like-'+id,'sen-r2-'+id,'sen-r3-'+id],EV=['react_help','react_region','react_more'];
[].forEach.call(document.querySelectorAll('.reacts button,.acts .like'),function(b){var i=(b.getAttribute('data-r')||1)-1,  /* .acts .like = 나만의뉴스 쪽 옛 공감 */
 n=b.querySelector('b'),K='citizenenergynews/'+RK[i],done=false;
 try{done=localStorage.getItem(RS[i])==='1'}catch(x){}
 function show(v){if(typeof v==='number')n.textContent=v}
 if(done)b.classList.add('on');
 fetch(NS+'get/'+K).then(function(r){return r.json()}).then(function(j){show(j.value||0)}).catch(function(){});
 b.addEventListener('click',function(){if(done)return;done=true;b.classList.add('on');try{localStorage.setItem(RS[i],'1')}catch(x){}
  show((parseInt(n.textContent,10)||0)+1);fetch(NS+'hit/'+K).then(function(r){return r.json()}).then(function(j){show(j.value)}).catch(function(){});
  if(b.closest('.reacts'))gtag('event',EV[i])})});
/* 듣기: 브라우저 읽어 주기(speechSynthesis, 비용 없음). 제목·부제·본문을 문장 단위로 잘라 차례로 읽는다 — 크롬은 긴 글을 한 번에 주면 15초쯤에서 끊긴다 */
var SP=window.speechSynthesis,lb=a.querySelector('[data-act=listen]'),q=[],cur=null;
function cut(t){var out=[],s=0,i,j,c;  /* 마침표 뒤가 빈칸·끝일 때만 끊는다(997.1kW·주소의 점은 안 끊음) */
 for(i=0;i<t.length;i++){c=t.charAt(i);if('.!?。！？'.indexOf(c)<0)continue;
  j=i;while(j+1<t.length&&'"\u201d\u2019)]」』'.indexOf(t.charAt(j+1))>=0)j++;
  if('。！？'.indexOf(c)>=0||j+1>=t.length||/\s/.test(t.charAt(j+1))){out.push(t.slice(s,j+1));s=j+1;i=j}}
 if(s<t.length)out.push(t.slice(s));
 return out.reduce(function(r,x){if(x.length<=200)return r.concat(x);  /* 긴 문장(영어판)은 쉼표+빈칸에서 한 번 더 나눔 */
  var w=x.split(', '),b='';w.forEach(function(y,k){y=k<w.length-1?y+', ':y;if(b&&(b+y).length>200){r.push(b);b=y}else b+=y});r.push(b);return r},[])}
function script(){var out=[first('.story-title')],els=document.querySelectorAll('.story-body p,.story-body h2'),i,el;
 for(i=0;i<els.length;i++){el=els[i];if(el.closest('.aisum,.tbl,figure')||/origin|ainote|fix|read-note|caption/.test(el.className))continue;out=out.concat(cut(el.textContent.trim()))}
 return out.filter(function(x){return x.trim()})}
function label(on){lb.textContent=lb.getAttribute(on?'data-on':'data-off');lb.classList.toggle('on',on)}
function stop(){q=[];cur=null;SP.cancel();label(false)}
function next(){var t=q.shift();if(!t){cur=null;label(false);return}
 cur=new SpeechSynthesisUtterance(t);cur.lang=document.documentElement.lang;
 cur.onend=function(e){if(e.target===cur)next()};cur.onerror=function(e){if(e.target===cur)stop()};SP.speak(cur)}
if(lb&&SP&&window.SpeechSynthesisUtterance){
 var chk=function(){var v=SP.getVoices(),c=document.documentElement.lang.slice(0,2);  /* 목소리 목록이 왔는데 이 언어가 없을 때만 단추를 숨김 */
  lb.hidden=v.length>0&&!v.some(function(x){return x.lang.toLowerCase().indexOf(c)===0})};
 chk();if(SP.addEventListener)SP.addEventListener('voiceschanged',chk);
 window.addEventListener('pagehide',function(){SP.cancel()})}
/* 요약 카드: 핵심 요약 3문장을 1080×1350 그림으로 그 자리에서 그린다(사이트에 그림 파일을 두지 않음) — 공유·저장 */
function wrap(g,t,w,cjk){var u=cjk?t.split(''):t.split(' '),out=[],ln='',i,x;
 for(i=0;i<u.length;i++){x=ln&&!cjk?ln+' '+u[i]:ln+u[i];
  if(ln&&g.measureText(x).width>w&&'、。，．！？）」』”’'.indexOf(u[i])<0){out.push(ln);ln=u[i]}else ln=x}
 if(ln)out.push(ln);return out}
function draw(){var W=1080,H=1350,P=84,c=document.createElement('canvas'),g=c.getContext('2d'),L=lang(),cjk=L==='JA'||L==='ZH';
 var title=first('.story-title'),serif=getComputedStyle(document.querySelector('.story-title')).fontFamily,sans=getComputedStyle(document.body).fontFamily;
 var sums=[].map.call(document.querySelectorAll('.aisum li'),function(x){return x.textContent}),S=[[66,40],[60,38],[54,36],[50,33],[46,30],[42,28],[38,26]],k,tl,sl,h,y;
 c.width=W;c.height=H;g.textBaseline='top';
 for(k=0;k<S.length;k++){g.font='900 '+S[k][0]+'px '+serif;tl=wrap(g,title,W-2*P,cjk);g.font='500 '+S[k][1]+'px '+sans;sl=sums.map(function(s){return wrap(g,s,W-2*P-44,cjk)});
  h=tl.length*S[k][0]*1.3+105+sl.reduce(function(n,x){return n+x.length*S[k][1]*1.5+20},0);if(h<=846||k===S.length-1)break}
 var F=S[k][0],B=S[k][1];
 g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle='#0b6b3a';g.fillRect(0,0,W,168);g.fillRect(0,H-14,W,14);
 g.fillStyle='#fff';g.font='900 56px '+serif;g.fillText(first('.mast-name'),P,58);
 g.font='500 28px '+sans;g.textAlign='right';g.fillText(first('.story-meta time'),W-P,76);g.textAlign='left';
 g.fillStyle='#0b6b3a';g.font='700 32px '+sans;g.fillText(first('.story .kick'),P,220);
 y=282;g.fillStyle='#141414';g.font='900 '+F+'px '+serif;tl.forEach(function(x){g.fillText(x,P,y);y+=F*1.3});
 y+=26;g.fillStyle='#0b6b3a';g.fillRect(P,y,W-2*P,3);y+=25;g.font='700 30px '+sans;g.fillText(first('.aisum-h'),P,y);y+=54;
 sl.forEach(function(ls){g.fillStyle='#0b6b3a';g.beginPath();g.arc(P+10,y+B*.72,7,0,7);g.fill();
  g.fillStyle='#141414';g.font='500 '+B+'px '+sans;ls.forEach(function(x){g.fillText(x,P+44,y);y+=B*1.5});y+=20});
 g.fillStyle='#d9d9d9';g.fillRect(P,1150,W-2*P,2);
 g.fillStyle='#777';g.font='400 23px '+sans;wrap(g,first('.ainote'),W-2*P,cjk).slice(0,3).forEach(function(x,i){g.fillText(x,P,1168+i*33)});
 g.fillStyle='#0b6b3a';g.font='700 30px '+sans;g.fillText('citizenenergynews.com',P,1278);
 return c}
function card(){var t=document.querySelector('.story').textContent,ff=function(x){return document.fonts&&document.fonts.load?document.fonts.load(x,t):0};
 var serif=getComputedStyle(document.querySelector('.story-title')).fontFamily,sans=getComputedStyle(document.body).fontFamily,CL={KO:['저장','닫기'],JA:['保存','閉じる'],ZH:['保存','关闭'],EN:['Save','Close']}[lang()];
 Promise.all([ff('900 60px '+serif),ff('700 30px '+sans),ff('500 30px '+sans),ff('400 30px '+sans)]).catch(function(){}).then(function(){draw().toBlob(function(b){
  var u=URL.createObjectURL(b),fn='citizenenergynews-'+num+'.png',f=new File([b],fn,{type:'image/png'}),d=document.createElement('div');d.className='cardview';
  d.innerHTML='<div><img alt=""><p><button type="button" data-c="share" hidden></button><a></a><button type="button" data-c="close"></button></p></div>';
  var s=d.querySelector('[data-c=share]'),dl=d.querySelector('a');d.querySelector('img').src=u;
  s.textContent=a.querySelector('[data-act=copy]').textContent;dl.textContent=CL[0];dl.href=u;dl.download=fn;d.querySelector('[data-c=close]').textContent=CL[1];
  if(navigator.canShare&&navigator.canShare({files:[f]})){s.hidden=false;s.addEventListener('click',function(){navigator.share({files:[f],title:document.title,text:document.title+' '+url()}).catch(function(){})})}
  d.addEventListener('click',function(e){if(e.target===d||e.target.closest('[data-c=close]')){d.remove();URL.revokeObjectURL(u)}});
  document.body.appendChild(d)},'image/png')})}
var MSG={KO:'URL이 복사되었습니다.',JA:'URLをコピーしました。',ZH:'网址已复制。',EN:'URL copied.'};
document.addEventListener('click',function(e){var b=e.target.closest('.acts [data-act]');if(!b)return;var t=b.getAttribute('data-act');
 if(t==='listen'){if(cur){stop();return}q=script();label(true);if(SP.speaking||SP.pending)SP.cancel();next();return}
 if(t==='card'){card();return}
 if(t==='copy'){var ts=a.querySelector('.toast'),ok=function(){ts.textContent=MSG[lang()];setTimeout(function(){ts.textContent=''},2500)};
  if(navigator.clipboard)navigator.clipboard.writeText(url()).then(ok,function(){prompt('URL',url())});else prompt('URL',url())}});
})();
// 시도별 기사 쪽(sido/): 단추로 한 시도만 보임, 주소 끝 #busan 으로도 (261223)
(function(){var box=document.querySelector('.sido');if(!box)return;
function pick(s){var bs=box.querySelectorAll('.sidos button'),it=box.querySelectorAll('.item'),ok=false,i;
 for(i=0;i<bs.length;i++)if(bs[i].getAttribute('data-s')===s)ok=true;
 if(!ok)s='';
 for(i=0;i<bs.length;i++)bs[i].classList.toggle('on',bs[i].getAttribute('data-s')===s);
 for(i=0;i<it.length;i++)it[i].hidden=!!s&&(' '+it[i].getAttribute('data-sido')+' ').indexOf(' '+s+' ')<0}
box.addEventListener('click',function(e){var b=e.target.closest('.sidos button');if(!b)return;var s=b.getAttribute('data-s');history.replaceState(null,'',s?'#'+s:location.pathname);pick(s)});
window.addEventListener('hashchange',function(){pick(location.hash.slice(1))});
pick(location.hash.slice(1))})();

/* 261029 첫화면: 왼쪽 큰기사 옆 빈칸에 사진 기사 하나 더 */
(function(){
  function fill(){
    var t=document.querySelector('.ml-ko .top3'); if(!t) return;
    var l=t.querySelector('.col-l'), c=t.querySelector('.col-c'); if(!l||!c||l.querySelector('.card.extra')) return;
    var lc=l.lastElementChild; if(!lc||c.lastElementChild.getBoundingClientRect().bottom-lc.getBoundingClientRect().bottom<80) return;
    var used={}; t.querySelectorAll('a[href]').forEach(function(a){used[a.getAttribute('href')]=1});
    var pick=null, kick='';
    document.querySelectorAll('.ml-ko .secs .sec').forEach(function(s){
      if(pick) return;
      s.querySelectorAll('h5 a, li a').forEach(function(a){
        var h=a.getAttribute('href'); if(!pick&&h&&h.indexOf('a/')===0&&!used[h]){pick=a;kick=(s.querySelector('h4').firstChild.textContent||'').trim();}
      });
    });
    if(!pick) return;
    var h=pick.getAttribute('href'), d=document.createElement('div'); d.className='card extra';
    d.innerHTML='<div class="ph"><img src="'+h+'photo.jpg" alt="" loading="lazy"></div><div class="kick"></div><h3><a></a></h3>';
    d.querySelector('img').onerror=function(){this.parentNode.remove()};
    d.querySelector('.kick').textContent=kick; var a=d.querySelector('h3 a'); a.href=h; a.textContent=pick.textContent;
    l.appendChild(d);
    var cb=c.lastElementChild.getBoundingClientRect().bottom, p=d.querySelector('.ph');
    if(p){var hh=p.offsetHeight+(cb-d.getBoundingClientRect().bottom)+parseFloat(getComputedStyle(d).paddingBottom); if(hh>=110){p.style.aspectRatio='auto';p.style.height=hh+'px'}else p.remove();}
    if(d.getBoundingClientRect().bottom>cb+20) d.remove();
  }
  if(document.readyState==='complete') fill(); else window.addEventListener('load',fill);
})();

/* 261029 고객센터: 위 띠·맨 아래에 링크 (HTML을 다시 만들어도 남도록 여기서 넣음) */
(function(){
  var ad=document.querySelector('.topbar .adlink');if(!ad||document.querySelector('.topbar a[href$="help/"]'))return;/* 261110 생성기 쪽은 정적 링크 — help 쪽만 */
  var base=ad.getAttribute('href').replace(/ad\/?$/,'');
  var T='<span class="ml-ko">고객센터</span><span class="ml-ja">カスタマーセンター</span><span class="ml-zh">客服中心</span><span class="ml-en">Help Center</span>';
  var a=document.createElement('a');a.className='adlink';a.href=base+'help/';a.innerHTML=T;ad.parentNode.insertBefore(a,ad.nextSibling);
  var f=document.querySelector('.foot .wrap');if(f&&!f.querySelector('a[href$="help/"]')){f.appendChild(document.createTextNode(' · '));var b=document.createElement('a');b.href=base+'help/';b.innerHTML=T;f.appendChild(b);}
})();

/* 261029 광고문의 화면에도 고객센터 왼쪽 메뉴 (ad/는 생성기가 다시 만들어서 여기서 넣음) */
(function(){
  var pg=document.querySelector('main .adpage');if(!pg||pg.classList.contains('helppage')||document.querySelector('.helpnav'))return;
  if(!/\/ad\/?(index\.html)?$/.test(location.pathname))return;
  function ml(k,j,z,e){return '<span class="ml-ko">'+k+'</span><span class="ml-ja">'+j+'</span><span class="ml-zh">'+z+'</span><span class="ml-en">'+e+'</span>'}
  var M=[['help/',ml('고객센터 안내','カスタマーセンター','客服中心','Help Center'),''],['help/reporters/',ml('기자 소개','記者紹介','记者介绍','Our Reporters'),''],['ad/',ml('광고문의','広告のお問い合わせ','广告咨询','Advertising'),'on'],['help/partner/',ml('제휴문의','提携のお問い合わせ','合作咨询','Partnerships'),''],['help/tip/',ml('기사제보','情報提供','新闻爆料','News Tips'),''],['help/copyright/',ml('저작권문의','著作権のお問い合わせ','版权咨询','Copyright'),''],['help/rules/',ml('보도준칙','報道準則','报道准则','Reporting Guidelines'),''],['help/press-ethics/',ml('언론윤리강령','言論倫理綱領','新闻伦理纲领','Press Code of Ethics'),'sub'],['help/reporter-ethics/',ml('기자윤리강령','記者倫理綱領','记者伦理纲领',"Journalists' Code of Ethics"),'sub']];
  var h='<strong>'+ml('고객센터','カスタマーセンター','客服中心','Help Center')+'</strong><ul>';
  for(var i=0;i<M.length;i++)h+='<li'+(M[i][2]?' class="'+M[i][2]+'"':'')+'><a href="'+(M[i][0]==='ad/'?'./':'/'+M[i][0])+'">'+M[i][1]+'</a></li>';
  var T={'ml-ko':'광고문의','ml-ja':'広告のお問い合わせ','ml-zh':'广告咨询','ml-en':'Advertising'};
  for(var c in T){var t=pg.querySelector('.'+c+' h1.story-title');if(t)t.textContent=T[c]}
  document.title=document.title.replace(/광고·제휴 문의/,'광고문의');
  var nav=document.createElement('nav');nav.className='helpnav';nav.innerHTML=h+'</ul>';
  var w=document.createElement('div');w.className='helpwrap';pg.parentNode.insertBefore(w,pg);w.appendChild(nav);w.appendChild(pg);pg.classList.add('helppage');
})();
/* 261029 광고 링크 이름 = 광고문의 (생성기 글자는 광고·제휴 문의) */
(function(){
  var T={'ml-ko':'광고문의','ml-ja':'広告のお問い合わせ','ml-zh':'广告咨询','ml-en':'Advertising'};
  var a=document.querySelectorAll('a[href$="ad/"]');
  for(var i=0;i<a.length;i++)for(var c in T){var s=a[i].querySelector('.'+c);if(s)s.textContent=T[c]}
})();
/* 261110 기사 바이라인은 생성기가 정적으로 넣음(BYLINE_DEFAULT) */
/* 261029 문체 담당 기자: help/reporters/mentors.json에서 그림 (withdrawn 날부터 빠짐) */
(function(){
  var box=document.querySelectorAll('[data-mentors]');if(!box.length)return;
  var today=new Date(Date.now()+9*3600e3).toISOString().slice(0,10);
  var E={'ml-ko':['문체 담당 기자','준비 중입니다.'],'ml-ja':['文体担当記者','準備中です。'],'ml-zh':['文风指导记者','准备中。'],'ml-en':['Style mentor','Coming soon.']};
  fetch('mentors.json',{cache:'no-store'}).then(function(r){return r.json()}).then(function(d){
    var on=(d.mentors||[]).filter(function(m){return m.posted&&m.posted<=today&&!(m.withdrawn&&m.withdrawn<=today)});
    for(var i=0;i<box.length;i++){
      var lg=box[i].closest('[class^="ml-"]').className.split(' ')[0],e=E[lg]||E['ml-ko'];
      if(!on.length){box[i].outerHTML='<p>'+e[1]+'</p>';continue}
      on.forEach(function(m){
        var c=document.createElement('div');c.className='rcard';
        c.innerHTML='<div class="rph"></div><em></em><b></b><ul class="rcv"></ul>';
        if(m.photo){var im=document.createElement('img');im.src='img/'+m.photo;im.alt='';c.firstChild.appendChild(im)}
        c.querySelector('em').textContent=e[0];c.querySelector('b').textContent=m.name;
        (m.cv||[]).forEach(function(x){var li=document.createElement('li');li.textContent=x;c.querySelector('ul').appendChild(li)});
        box[i].appendChild(c);
      });
    }
  });
})();
/* 261029 사진 + 제목 = 한 기사: 사진을 눌러도 그 기사로 (생성기 HTML은 사진에 링크가 없어서 여기서 연결) */
(function(){
  function link(img){
    if(img.closest('a,.story,.helppage'))return null;
    for(var p=img.parentNode,i=0;p&&i<3;p=p.parentNode,i++){var a=p.querySelector('h2 a[href],h3 a[href],h4 a[href]');if(a)return a}
    return null;
  }
  var css=document.createElement('style');css.textContent='main .ph img{cursor:pointer}';document.head.appendChild(css);
  document.addEventListener('click',function(e){
    if(e.target.tagName!=='IMG')return;var a=link(e.target);if(!a)return;
    if(e.ctrlKey||e.metaKey||e.button===1)window.open(a.href);else location.href=a.href;
  });
})();
/* 261029 법정 표기(신문법): 발행인·편집인·청소년보호책임자·주소 — 등록번호·등록일·전화는 등록 후 추가 */
(function(){
  var w=document.querySelector('.foot .wrap');if(!w||w.querySelector('.legal'))return;/* 261110 생성기 쪽은 정적 — help 쪽만 */
  var d=document.createElement('div');d.className='legal';
  d.textContent='등록번호 부산,아00715 · 등록일 2026.11.09 · 발행인 김재호 · 편집인 김대오 · 청소년보호책임자 김대오 · 주소 부산광역시 사하구 하신중앙로 180 · 전화 1644-2358';
  var s=w.querySelector('strong');w.insertBefore(d,s?s.nextSibling:w.firstChild);
})();
/* 261029 인터넷신문 등록 전 기사 숨김 — 등록 나오면 HIDE=false 로 바꾸면 그대로 되돌아옴 */
(function(){
  var HIDE=false;/* 261102 대표 지시: 첫화면·기사 다시 공개 + 시험 운영 안내창(아래) */if(!HIDE)return;
  if(/\/(help|privacy|ad|sec)\//.test(location.pathname))return;
  var r=document.createElement('meta');r.name='robots';r.content='noindex';document.head.appendChild(r);
  /* 261102 대표 지시: 기사 링크(/a/…)로 직접 들어오면 기사는 보이게 — 첫화면·목록만 숨김 */
  if(/\/a\/[^\/]+/.test(location.pathname))return;
  var m=document.querySelector('main');if(!m)return;
  m.innerHTML='<div class="prep"><p>시민에너지신문은 인터넷신문 등록 준비 중입니다.<br>등록 후 기사를 다시 공개합니다.</p><p lang="en">Citizen Energy News is preparing its registration as an internet newspaper. Articles will be available again soon.</p></div>';
})();
/* 261102 대표 지시: 테스트 기간 — 첫화면 메인 기사 2개(큰기사+왼쪽 첫 기사)만 보이고 나머지 숨김. 기사 쪽도 그 2개만. 끝나면 ONLY2=false */
(function(){
  var ONLY2=false;/* 261112 등록증 나옴 *//* 261106 대표 지시: 숨긴 기사 전부 공개 → 같은 날 다시 가림 */if(!ONLY2)return;
  if(/\/(help|privacy|ad)\//.test(location.pathname))return;
  var css=document.createElement('style');
  css.textContent='.front .leadmore,.front .col-l .card~.card,.front .col-r,main .secs,main .hband,.cen-tk,.topbar .cen-srch{display:none!important}';
  document.head.appendChild(css);
  function keep(doc){var a=[],l=doc.querySelector('.front .lead h2 a'),c=doc.querySelector('.front .col-l .card h3 a');if(l)a.push(l.getAttribute('href'));if(c)a.push(c.getAttribute('href'));return a.map(function(h){return h.replace(/^\.?\/?/,'').replace(/\/?$/,'/')})}
  var root=location.origin+'/';
  var p=location.pathname.replace(/^\//,'');
  if(document.querySelector('.front'))return;
  var m=document.querySelector('main');if(!m)return;
  m.style.visibility='hidden';
  var msg='<div class="prep"><p>테스트 중입니다. 지금은 메인 기사만 공개합니다.</p><p><a href="'+root+'">첫화면으로</a></p></div>';
  if(!/^a\/[^\/]+/.test(p)){m.innerHTML=msg;m.style.visibility='';return}
  fetch(root+'index.html',{cache:'no-store'}).then(function(r){return r.text()}).then(function(t){
    var ok=keep(new DOMParser().parseFromString(t,'text/html'));
    var me=p.match(/^a\/[^\/]+\//);me=me?me[0]:p;
    if(ok.indexOf(me)<0)m.innerHTML=msg;
    m.style.visibility='';
  }).catch(function(){m.style.visibility=''});
})();
/* 261102 대표 지시: 시험 운영 안내창 — 등록 나오면 TEST=false */
(function(){
  var TEST=false;/* 261112 등록증 나옴 *//* 261106 대표 지시: 안내창 없앰 → 같은 날 다시 띄움 */if(!TEST)return;
  if(/\/(help|privacy|ad|sec)\//.test(location.pathname))return;
  /* 261102 대표 지시: 안내창 매번 띄움(닫아도 쪽 옮기면 다시) */
  var c=document.createElement('style');c.textContent='.cen-test{position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px}.cen-test div{background:#fff;color:#222;max-width:420px;border-radius:10px;padding:22px 20px;line-height:1.6;font-size:15px;box-shadow:0 8px 30px rgba(0,0,0,.25)}.cen-test b{display:block;font-size:18px;margin-bottom:8px}.cen-test small{display:block;color:#666;margin-top:8px}.cen-test button{margin-top:14px;width:100%;padding:10px;border:0;border-radius:6px;background:#1f6f43;color:#fff;font-size:15px;cursor:pointer}';
  document.head.appendChild(c);
  var o=document.createElement('div');o.className='cen-test';
  o.innerHTML='<div role="dialog" aria-modal="true"><b>테스트 중입니다</b>시민에너지신문은 인터넷신문 등록을 신청 중이며, 지금은 정식 창간 전 시험 운영 기간입니다. 기사 내용은 바뀔 수 있습니다.<small>試験運用中です · 试运行中 · Trial operation — registration pending</small><button type="button">확인</button></div>';
  function close(){o.remove()}
  o.querySelector('button').onclick=close;o.onclick=function(e){if(e.target===o)close()};
  document.body.appendChild(o);
})();
/* 261106 대표 지시: 기사 검색·최신 기사 줄·기사제보(누르면 바로 구글폼) (search.json = 생성기가 만듦, help/tip/ = 김재호 관리) */
(function(){
  var me=document.querySelector('script[src*="site.js"]');if(!me)return;
  var src=me.getAttribute('src'),base=src.replace(/site\.js.*$/,''),ver=(src.split('v=')[1]||'');
  function lg(){return (document.documentElement.getAttribute('data-l')||'KO').toLowerCase()}
  function ml(k,j,z,e){return '<span class="ml-ko">'+k+'</span><span class="ml-ja">'+j+'</span><span class="ml-zh">'+z+'</span><span class="ml-en">'+e+'</span>'}
  function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var st=document.createElement('style');st.textContent=
   '.cen-tk{border-bottom:1px solid #e3e3e3;background:#fafafa;font-size:14px}.cen-tk .wrap{display:flex;align-items:center;gap:12px;height:38px;overflow:hidden}'+
   '.cen-tk b{flex:none;color:#fff;background:var(--accent,#1f6f43);padding:2px 10px;border-radius:3px;font-size:13px}'+
   '.cen-tk a{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#222}.cen-tk time{flex:none;color:#888;font-size:13px}'+
   '.cen-sq{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;justify-content:center;align-items:flex-start;padding:60px 16px 16px}'+
   '.cen-sq>div{background:#fff;width:100%;max-width:640px;max-height:80vh;display:flex;flex-direction:column;border-radius:8px;overflow:hidden;box-shadow:0 8px 30px rgba(0,0,0,.25)}'+
   '.cen-sq input{border:0;border-bottom:2px solid var(--accent,#1f6f43);padding:16px;font-size:17px;outline:0;width:100%;box-sizing:border-box}'+
   '.cen-sq ul{list-style:none;margin:0;padding:0;overflow:auto}.cen-sq li a{display:block;padding:12px 16px;border-bottom:1px solid #eee;color:#222}'+
   '.cen-sq li a:hover{background:#f4f8f5;text-decoration:none}.cen-sq li small{display:block;color:#888;font-size:13px;margin-top:2px}.cen-sq .none{padding:16px;color:#888}';
  document.head.appendChild(st);
  var DB=null,wait=[];
  function db(f){if(DB)return f(DB);wait.push(f);if(wait.length>1)return;
    fetch(base+'search.json?v='+ver).then(function(r){return r.json()}).then(function(j){DB=j;var w=wait;wait=[];w.forEach(function(g){g(DB)})}).catch(function(){wait=[]})}
  function T(p,f){var l=lg();return (p[f]&&(p[f][l]||p[f].ko))||''}
  /* 위 띠 링크: 검색 · 기사제보 */
  var ad=document.querySelector('.topbar .adlink');
  if(ad){
    var s=document.createElement('button');s.type='button';s.className='adlink cen-srch';s.innerHTML=ml('검색','検索','搜索','Search');ad.parentNode.insertBefore(s,ad);
    var t=document.createElement('a');t.className='adlink';t.href='https://docs.google.com/forms/d/e/1FAIpQLSfmD1UmAwErXru4BHybowZTTHaM6JYe-ZCpUG8xjVyhc6ycPQ/viewform';t.target='_blank';t.rel='noopener';t.innerHTML=ml('기사제보','情報提供','新闻爆料','News Tips');ad.parentNode.insertBefore(t,ad);
    s.addEventListener('click',function(e){e.preventDefault();open()});
  }
  document.querySelectorAll('[data-search]').forEach(function(b){b.addEventListener('click',open)});  /* 261128 404 쪽 '기사 검색' 버튼 */
  var f=document.querySelector('.foot .wrap');
  if(f){f.appendChild(document.createTextNode(' · '));var b=document.createElement('a');b.href='https://docs.google.com/forms/d/e/1FAIpQLSfmD1UmAwErXru4BHybowZTTHaM6JYe-ZCpUG8xjVyhc6ycPQ/viewform';b.target='_blank';b.rel='noopener';b.innerHTML=ml('기사제보','情報提供','新闻爆料','News Tips');f.appendChild(b)}
  /* 검색 창 */
  var PH={ko:'기사 제목·부제로 찾기',ja:'記事のタイトルで検索',zh:'按标题搜索',en:'Search headlines'};
  var NO={ko:'찾는 기사가 없습니다.',ja:'該当する記事はありません。',zh:'没有找到相关文章。',en:'No matching articles.'};
  function open(){
    var o=document.createElement('div');o.className='cen-sq';
    o.innerHTML='<div role="dialog" aria-modal="true"><input type="search" placeholder="'+PH[lg()]+'"><ul></ul></div>';
    var i=o.querySelector('input'),u=o.querySelector('ul');
    function close(){o.remove();document.removeEventListener('keydown',k)}
    function k(e){if(e.key==='Escape')close()}
    o.addEventListener('click',function(e){if(e.target===o)close()});document.addEventListener('keydown',k);
    function run(){var q=i.value.trim().toLowerCase();if(!q){u.innerHTML='';return}
      db(function(d){var w=q.split(/\s+/),r=[];
        for(var n=0;n<d.length&&r.length<40;n++){var p=d[n],h=(T(p,'t')+' '+T(p,'u')).toLowerCase(),ok=true;
          for(var m=0;m<w.length;m++)if(h.indexOf(w[m])<0){ok=false;break}
          if(ok)r.push(p)}
        u.innerHTML=r.length?r.map(function(p){return '<li><a href="'+base+'a/'+p.i+'/"><b>'+esc(T(p,'t'))+'</b><small>'+esc(p.d.replace(/-/g,'.'))+' · '+esc(T(p,'u').slice(0,80))+'</small></a></li>'}).join(''):'<li class="none">'+NO[lg()]+'</li>'})}
    i.addEventListener('input',run);document.body.appendChild(o);i.focus();db(function(){});
  }
  /* 첫 화면: 메뉴 아래 최신 기사 줄 */
  var nav=document.querySelector('nav.nav');
  if(nav&&document.querySelector('main .front')){
    var bar=document.createElement('div');bar.className='cen-tk';
    bar.innerHTML='<div class="wrap"><b>'+ml('최신','最新','最新','Latest')+'</b><a></a></div>';  /* 오른쪽 날짜 뺌 — 위 띠 날짜와 겹침(261116 사용자) */
    nav.parentNode.insertBefore(bar,nav.nextSibling);
    var a=bar.querySelector('a'),idx=0,tmr=0;
    db(function(d){var L=d.slice(0,10);if(!L.length){bar.remove();return}
      function show(){var p=L[idx%L.length];a.href=base+'a/'+p.i+'/';a.textContent=T(p,'t');idx++}
      show();tmr=setInterval(show,4000);
      bar.addEventListener('mouseenter',function(){clearInterval(tmr)});bar.addEventListener('mouseleave',function(){clearInterval(tmr);tmr=setInterval(show,4000)});
      document.addEventListener('click',function(e){if(e.target.closest('#langs button')){idx=Math.max(0,idx-1);show()}})});
  }
  // 칸 목록 전체/국내/해외 버튼 (261112 사용자)
  document.addEventListener('click',function(e){var b=e.target.closest('.rgn button');if(!b)return;
    var box=b.closest('.list');box.setAttribute('data-show',b.getAttribute('data-r'));
    box.querySelectorAll('.rgn button').forEach(function(x){x.classList.toggle('on',x===b)});
    if(box.querySelector('.old-box'))history.replaceState(null,'',b.getAttribute('data-r')==='old'?'#old':location.pathname)});
  // 261225 옛이야기: 주소 끝 #old 로 들어오면 그 단추를 누른 상태로
  if(location.hash==='#old'){var ob=document.querySelector('.rgn button[data-r=old]');if(ob)ob.click()}
})();
/* 261116 사용자: 모바일 위 띠 고객센터 뒤 '앱 설치' → 휴대폰 홈 화면에 신문 아이콘 */
(function(){
  if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(function(){});
  var a=document.querySelector('.topbar .appinst');if(!a)return;
  if(matchMedia('(display-mode: standalone)').matches||navigator.standalone){a.style.display='none';return}
  var dp=null;
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e});
  window.addEventListener('appinstalled',function(){a.style.display='none'});
  a.addEventListener('click',function(e){e.preventDefault();
    if(dp){dp.prompt();dp.userChoice.then(function(){dp=null});return}
    /* 261116 카톡 등 앱 안 브라우저는 홈 화면 추가가 막혀 있음 → 바깥 브라우저로 열기(거기서 다시 '앱 설치') */
    var ua=navigator.userAgent,u=location.href.split('#')[0];
    if(/KAKAOTALK/i.test(ua)){location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(u);return}
    if(/Android/i.test(ua)&&/NAVER|Instagram|FBAN|FBAV|Line\/|DaumApps|; wv\)/i.test(ua)){location.href='intent://'+u.replace(/^https?:\/\//,'')+'#Intent;scheme=https;package=com.android.chrome;end';return}
    var ios=/iphone|ipad|ipod/i.test(navigator.userAgent),l=(document.documentElement.getAttribute('data-l')||'KO').toLowerCase();
    var M={ko:[ios?'화면 아래 공유 버튼(□↑)을 누른 뒤 「홈 화면에 추가」를 누르세요.':'브라우저 메뉴(⋮ 또는 ≡)에서 「홈 화면에 추가」를 누르세요. 삼성 인터넷은 「현재 페이지 추가 → 홈 화면」입니다.','닫기'],
      ja:[ios?'画面下の共有ボタン(□↑)から「ホーム画面に追加」を選んでください。':'ブラウザのメニュー(⋮)から「ホーム画面に追加」を選んでください。','閉じる'],
      zh:[ios?'点击屏幕下方的分享按钮(□↑)，再选择「添加到主屏幕」。':'在浏览器菜单(⋮)中选择「添加到主屏幕」。','关闭'],
      en:[ios?'Tap the Share button (□↑) at the bottom, then "Add to Home Screen".':'Open the browser menu (⋮) and tap "Add to Home screen" or "Install app".','Close']};
    var m=M[l]||M.ko,d=document.createElement('div');d.className='appguide';
    d.innerHTML='<div><p></p><button type="button"></button></div>';d.querySelector('p').textContent=m[0];d.querySelector('button').textContent=m[1];
    d.addEventListener('click',function(){d.remove()});document.body.appendChild(d)});
})();
