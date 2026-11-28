var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};

// 1) Yozuv effekti
var words=['kod yozamiz','sayt yasaymiz','o‘yin yaratamiz','g‘alaba qozonamiz'],wi=0,ci=0,del=false,tp=$('#type');
(function type(){
  var w=words[wi];ci+=del?-1:1;tp.textContent=w.slice(0,ci);
  var t=del?40:90;
  if(!del&&ci===w.length){del=true;t=1400}
  else if(del&&ci===0){del=false;wi=(wi+1)%words.length;t=300}
  setTimeout(type,t);
})();

// 2) Zarrachalar foni
var cv=$('#bg'),cx=cv.getContext('2d'),P=[],W,H;
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight;P=[];var n=Math.min(70,Math.floor(W*H/18000));for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4})}
rs();addEventListener('resize',rs);
(function draw(){
  cx.clearRect(0,0,W,H);cx.fillStyle='rgba(139,92,246,.7)';
  P.forEach(function(p,i){
    p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
    cx.beginPath();cx.arc(p.x,p.y,1.8,0,7);cx.fill();
    for(var j=i+1;j<P.length;j++){var q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);
      if(d<120){cx.strokeStyle='rgba(34,211,238,'+(.18*(1-d/120))+')';cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}
  });
  requestAnimationFrame(draw);
})();

// 3) Sichqoncha nuri va skroll chizig‘i
addEventListener('mousemove',function(e){$('#glow').style.transform='translate('+(e.clientX)+'px,'+(e.clientY)+'px)'});
addEventListener('scroll',function(){
  var h=document.documentElement;$('#prog').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';
});

// 4) 3D tilt
$$('.tilt').forEach(function(el){
  el.addEventListener('mousemove',function(e){
    var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    el.style.transform='perspective(700px) rotateY('+(x*10)+'deg) rotateX('+(-y*10)+'deg) translateY(-4px)';
  });
  el.addEventListener('mouseleave',function(){el.style.transform=''});
});

// 5) Paydo bo‘lish va hisoblagichlar
var io=new IntersectionObserver(function(es){es.forEach(function(x){
  if(!x.isIntersecting)return;x.target.classList.add('in');io.unobserve(x.target);
  var b=$('b[data-n]',x.target);if(b){var n=+b.dataset.n,c=0,st=Math.max(1,Math.ceil(n/40));
    var iv=setInterval(function(){c=Math.min(n,c+st);b.textContent=c;if(c>=n)clearInterval(iv)},35)}
})},{threshold:.15});
$$('.rv').forEach(function(e){io.observe(e)});

// 6) Mavzu va menyu
$('#theme').onclick=function(){
  var r=document.documentElement,d=r.dataset.theme?r.dataset.theme==='dark':!matchMedia('(prefers-color-scheme:light)').matches;
  r.dataset.theme=d?'light':'dark';
};
$('#burger').onclick=function(){$('#menu').classList.toggle('open')};
$$('#menu a').forEach(function(a){a.onclick=function(){$('#menu').classList.remove('open')}});

// 7) Interaktiv demo
var demos=[
 {code:'<button id="btn">Bos meni!</button>\n\nbtn.onclick = () => {\n  alert("Salom, Uzbekiston! 🇺🇿");\n};',
  run:function(o){o.innerHTML='<button>Bos meni!</button>';$('button',o).onclick=function(){this.textContent='Salom, O‘zbekiston! 🇺🇿'}}},
 {code:'.box {\n  background: linear-gradient(\n    135deg, #8b5cf6, #22d3ee\n  );\n  border-radius: 18px;\n}',
  run:function(o){o.innerHTML='<div class="gbox"></div>';var g=$('.gbox',o),h=260;g.style.background='linear-gradient(135deg,#8b5cf6,#22d3ee)';
   g.onmousemove=function(){h=(h+12)%360;g.style.background='linear-gradient(135deg,hsl('+h+',80%,60%),hsl('+(h+60)+',80%,55%))'}}},
 {code:'let n = 0;\n\nplus.onclick = () => {\n  counter.textContent = ++n;\n};',
  run:function(o){o.innerHTML='<div style="text-align:center"><div class="cnt">0</div><button>+1</button></div>';var n=0;$('button',o).onclick=function(){$('.cnt',o).textContent=++n}}}
];
function show(i){$('#code').textContent=demos[i].code;demos[i].run($('#out'))}
$$('.tabs button').forEach(function(b){b.onclick=function(){
  $$('.tabs button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');show(+b.dataset.t)}});
show(0);

// 8) Loyihalar filtri
$$('.filt button').forEach(function(b){b.onclick=function(){
  $$('.filt button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
  $$('#plist .c').forEach(function(c){c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.c!==b.dataset.f)})}});

// 9) Forma tekshiruvi
$('#f').addEventListener('submit',function(e){
  e.preventDefault();var er=$('#err');
  if($('#nm').value.trim().length<2)return er.textContent='Ismingizni kiriting';
  if(!/^\S+@\S+\.\S+$/.test($('#em').value))return er.textContent='Email noto‘g‘ri';
  if($('#ms').value.trim().length<5)return er.textContent='Xabar juda qisqa';
  er.textContent='';this.style.display='none';$('#ok').style.display='block';
});

// 10) Suhbat demosi
var R=[
 [/salom|assalom|hello|hi/i,'Salom! Bugun nima yaratamiz? 🚀'],
 [/sayt|web|sahifa/i,'Albatta! HTML, CSS va JS bilan zamonaviy sayt yasayman. Mavzuni ayting, qolganini menga qoldiring. 💻'],
 [/o‘yin|oyin|game/i,'Ha! Brauzerda 2D va 3D o‘yinlar yarata olaman: parking, shooter, hatto sandbox. 🎮'],
 [/musobaqa|g‘alaba|galaba|o‘rin|orin/i,'Albatta! Toza kod, chiroyli dizayn va aniq g‘oya bor joyda 1-o‘rin yaqin. 🏆'],
 [/rahmat|raxmat|thanks/i,'Marhamat! Yana yordam kerak bo‘lsa, shu yerdaman. 😊']
];
var ms=$('#msgs');
function add(t,c){var d=document.createElement('div');d.className='m '+c;d.innerHTML=t;ms.appendChild(d);ms.scrollTop=ms.scrollHeight;return d}
function ask(q){
  add(q.replace(/</g,'&lt;'),'me');
  var d=add('<span class="dots"><span></span><span></span><span></span></span>','bot'),a='Qiziq savol! Batafsil aytsangiz, yaxshiroq yordam bera olaman. ✨';
  R.forEach(function(r){if(r[0].test(q))a=r[1]});
  setTimeout(function(){d.textContent=a;ms.scrollTop=ms.scrollHeight},900);
}
$('#cf').addEventListener('submit',function(e){e.preventDefault();var v=$('#ci').value.trim();if(v){ask(v);$('#ci').value=''}});
$$('#sug button').forEach(function(b){b.onclick=function(){ask(b.textContent)}});

// 11) Ko‘nikmalar chiziqlari
var so=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){
  $$('em[data-w]',x.target).forEach(function(e){e.style.width=e.dataset.w+'%'});so.unobserve(x.target)}})},{threshold:.3});
so.observe($('.sk'));

// 12) Magnit tugmalar
$$('.btn').forEach(function(b){
  b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.2)+'px,'+((e.clientY-r.top-r.height/2)*.3)+'px)'});
  b.addEventListener('mouseleave',function(){b.style.transform=''});
});

// 13) Konfetti (forma yuborilganda)
function confetti(){
  var c=$('#conf'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
  var cols=['#8b5cf6','#22d3ee','#34d399','#fbbf24','#f472b6'],ps=[];
  for(var i=0;i<140;i++)ps.push({x:innerWidth/2,y:innerHeight*.6,vx:(Math.random()-.5)*16,vy:-Math.random()*16-4,s:Math.random()*8+4,c:cols[i%5],r:Math.random()*6});
  var f=0;(function a(){x.clearRect(0,0,c.width,c.height);
    ps.forEach(function(p){p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=.2;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);x.restore()});
    if(++f<150)requestAnimationFrame(a);else x.clearRect(0,0,c.width,c.height)})();
}
$('#f').addEventListener('submit',function(){if(!$('#err').textContent)setTimeout(confetti,50)});

// 14) Loyiha kartalari — bosilganda ochiladi
function modal(c){
  var m=document.createElement('div');m.className='modal';
  m.innerHTML='<div><div class="ic" style="margin:0 auto">'+$('.ic',c).textContent+'</div><h3>'+$('h3',c).textContent+'</h3><p>'+$('p',c).textContent+'</p><p style="font-size:14px">Bu loyiha havolasi hali ulanmagan.</p><button class="btn">Yopish</button></div>';
  m.onclick=function(e){if(e.target===m||e.target.tagName==='BUTTON')m.remove()};
  document.body.appendChild(m);
}
$$('#plist .c').forEach(function(c){
  c.tabIndex=0;c.setAttribute('role','link');
  function go(){var u=c.dataset.href;if(u)openP(u,$('h3',c).textContent);else modal(c)}
  c.addEventListener('click',go);
  c.addEventListener('keydown',function(e){if(e.key==='Enter')go()});
});

// 15) Loyiha sayt ichida ochiladi
function openP(u,title){
  var v=document.createElement('div');v.className='viewer';
  v.innerHTML='<div class="vb"><button class="btn" id="vx">← Orqaga</button><b></b><span>Esc — yopish</span></div><iframe allow="fullscreen" sandbox="allow-scripts allow-pointer-lock allow-forms allow-popups"></iframe>';
  $('b',v).textContent=title;
  var f=$('iframe',v);
  if(window.PROJ&&window.PROJ[u])f.srcdoc=window.PROJ[u];else f.src=u;
  function close(){v.remove();document.body.style.overflow='';removeEventListener('keydown',esc)}
  function esc(e){if(e.key==='Escape')close()}
  $('#vx',v).onclick=close;addEventListener('keydown',esc);
  document.body.style.overflow='hidden';document.body.appendChild(v);
}

// 16) Preloader
(function(){var pre=$('#pre'),pe=$('em',pre),pp=0,iv=setInterval(function(){pp=Math.min(100,pp+Math.random()*22);pe.style.width=pp+'%';
 if(pp>=100){clearInterval(iv);setTimeout(function(){pre.classList.add('done')},250);setTimeout(function(){pre.remove()},900)}},110)})();

// 17) Maxsus kursor
if(matchMedia('(pointer:fine)').matches){var rg=$('#ring');
 addEventListener('mousemove',function(e){rg.classList.add('on');rg.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'});
 document.addEventListener('mouseover',function(e){rg.classList.toggle('big',!!e.target.closest('a,button,.c,summary,li,input'))})}

// 18) 3D wireframe (ikosaedr)
(function(){var cv=$('#cube'),x=cv.getContext('2d'),f=(1+Math.sqrt(5))/2,V=[],E=[],mx=0,my=0;
 [[0,1,f],[0,1,-f],[0,-1,f],[0,-1,-f],[1,f,0],[1,-f,0],[-1,f,0],[-1,-f,0],[f,0,1],[f,0,-1],[-f,0,1],[-f,0,-1]].forEach(function(v){V.push(v)});
 for(var i=0;i<12;i++)for(var k=i+1;k<12;k++){var d=Math.hypot(V[i][0]-V[k][0],V[i][1]-V[k][1],V[i][2]-V[k][2]);if(Math.abs(d-2)<.01)E.push([i,k])}
 addEventListener('mousemove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
 (function r(t){t*=.0006;x.clearRect(0,0,360,360);var a=t+mx*2,b=t*.7+my*2,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
  var Pp=V.map(function(v){var X=v[0]*ca-v[2]*sa,Z=v[0]*sa+v[2]*ca,Y=v[1]*cb-Z*sb;Z=v[1]*sb+Z*cb;var s=95/(4-Z*.4);return[180+X*s,180+Y*s,Z]});
  x.lineWidth=1.5;E.forEach(function(e){var p=Pp[e[0]],q=Pp[e[1]];x.strokeStyle='rgba(34,211,238,'+(.35+.3*((p[2]+q[2])/6+.5))+')';x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.stroke()});
  x.fillStyle='#8b5cf6';Pp.forEach(function(p){x.beginPath();x.arc(p[0],p[1],3,0,7);x.fill()});requestAnimationFrame(r)})(0)})();

// 19) Aktiv menyu va "yuqoriga" tugmasi
var tb=document.createElement('button');tb.className='top';tb.textContent='↑';tb.onclick=function(){scrollTo({top:0,behavior:'smooth'})};document.body.appendChild(tb);
addEventListener('scroll',function(){tb.classList.toggle('on',scrollY>600)});
var spy=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting)$$('#menu a').forEach(function(a){a.classList.toggle('act',a.getAttribute('href')==='#'+x.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});
$$('section[id]').forEach(function(s){spy.observe(s)});

// 20) Buyruqlar paneli (Ctrl+K)
function palette(){
  if($('.pal'))return;var it=[['🏠 Bosh sahifa','#top'],['👤 Men haqimda','#about'],['✨ Imkoniyatlar','#services'],['🧪 Jonli demo','#demo'],['💬 Suhbat','#chat'],['📊 Ko‘nikmalar','#skills'],['📁 Loyihalar','#projects'],['🗺 Yo‘l xaritasi','#road'],['❓ Savol-javob','#faq'],['✉ Aloqa','#contact']];
  $$('#plist .c').forEach(function(c){it.push(['▶ '+$('h3',c).textContent+' ni ochish',c])});
  var p=document.createElement('div');p.className='pal';p.innerHTML='<div><input placeholder="Qidirish: bo‘lim yoki loyiha..." autofocus><ul></ul></div>';
  var inp=$('input',p),ul=$('ul',p),sel=0,cur=it;
  function ren(){ul.innerHTML='';cur.forEach(function(x,i){var l=document.createElement('li');l.textContent=x[0];if(i===sel)l.className='sel';l.onclick=function(){go(x)};ul.appendChild(l)})}
  function go(x){p.remove();if(typeof x[1]==='string')location.hash=x[1];else x[1].click()}
  inp.oninput=function(){var q=inp.value.toLowerCase();cur=it.filter(function(x){return x[0].toLowerCase().indexOf(q)>-1});sel=0;ren()};
  inp.onkeydown=function(e){if(e.key==='ArrowDown'){sel=Math.min(cur.length-1,sel+1);ren();e.preventDefault()}else if(e.key==='ArrowUp'){sel=Math.max(0,sel-1);ren();e.preventDefault()}else if(e.key==='Enter'&&cur[sel])go(cur[sel]);else if(e.key==='Escape')p.remove()};
  p.onclick=function(e){if(e.target===p)p.remove()};document.body.appendChild(p);ren();inp.focus();
}
$('#kbtn').onclick=palette;
addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();palette()}});

// 21) Fon ranglari
var TH=[
 ['O‘zbekiston','conic-gradient(#0099b5,#fff,#1eb53a,#ce1126,#0099b5)',null],
 ['Sariq','#ffd600',{bg:'#141000',sf:'#211a04',sf2:'#2d2408',bd:'#4a3b0a',a:'#f5b700',b:'#ffea00',c:'#ff9100',g:['#ffd600','#ffea00','#ffb300']}],
 ['Olovrang','#ff6a00',{bg:'#140700',sf:'#210e03',sf2:'#2e1405',bd:'#4d2008',a:'#ff6a00',b:'#ff9100',c:'#ffd600',g:['#ff6a00','#ff3d00','#ff9100']}],
 ['Qizil','#ff1a1a',{bg:'#140404',sf:'#200808',sf2:'#2c0c0c',bd:'#4a1212',a:'#ff1a1a',b:'#ff5252',c:'#ff9100',g:['#ff1a1a','#d50000','#ff5252']}],
 ['Aqua','#00e5ff',{bg:'#021416',sf:'#062428',sf2:'#0a3237',bd:'#0f4a50',a:'#00b8d4',b:'#18ffff',c:'#64ffda',g:['#00e5ff','#18ffff','#00b8d4']}],
 ['To‘q aqua','#00838f',{bg:'#010d0f',sf:'#04191d',sf2:'#07252a',bd:'#0b3a40',a:'#00838f',b:'#00acc1',c:'#26c6da',g:['#00838f','#006064','#00acc1']}],
 ['Oq','#e5e7eb','light']
];
var VR=['bg','sf','sf2','bd','a','b','c'],cur=0;
function setTheme(i){
  var r=document.documentElement,t=TH[i];cur=i;
  VR.forEach(function(v){r.style.removeProperty('--'+v)});['--g1','--g2','--g3'].forEach(function(v){r.style.removeProperty(v)});
  document.body.classList.remove('fx');
  if(t[2]==='light'){r.dataset.theme='light';document.body.classList.add('fx')}
  else if(t[2]){r.dataset.theme='dark';document.body.classList.add('fx');VR.forEach(function(v){r.style.setProperty('--'+v,t[2][v])});t[2].g.forEach(function(x,k){r.style.setProperty('--g'+(k+1),x)})}
  else r.dataset.theme='dark';
  try{localStorage.setItem('th',i)}catch(e){}
  $$('.pp button').forEach(function(b,k){b.classList.toggle('on',k===i)});
}
$('#pbtn').onclick=function(e){
  var o=$('.pp');if(o){o.remove();return}
  var p=document.createElement('div');p.className='pp';p.innerHTML='<p>Fon rangini tanlang</p>';
  TH.forEach(function(t,i){var b=document.createElement('button');b.title=t[0];b.style.background=t[1];b.onclick=function(){setTheme(i)};if(i===cur)b.className='on';p.appendChild(b)});
  document.body.appendChild(p);e.stopPropagation();
};
document.addEventListener('click',function(e){var p=$('.pp');if(p&&!p.contains(e.target)&&e.target.id!=='pbtn')p.remove()});
$('#theme').addEventListener('click',function(){var r=document.documentElement;VR.forEach(function(v){r.style.removeProperty('--'+v)});document.body.classList.remove('fx');cur=0});
try{var sv=+localStorage.getItem('th');if(sv>0&&TH[sv])setTheme(sv)}catch(e){}
