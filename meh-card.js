(function(){
var C=window.CARD||{};
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
// title
var h=$('#title');if(h){var t=h.getAttribute('data-text'),k=0;t.split(' ').forEach(function(w){var wd=document.createElement('span');wd.className='w';w.split('').forEach(function(c){var s=document.createElement('span');s.textContent=c;s.style.animationDelay=(0.2+k++*0.04)+'s';wd.appendChild(s)});h.appendChild(wd);h.appendChild(document.createTextNode(' '))})}
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
$$('.rev').forEach(function(el){io.observe(el)});
// progress
var bar=$('#bar');function prog(){var d=document.documentElement;bar.style.width=(d.scrollTop/(d.scrollHeight-d.clientHeight)*100)+'%'}addEventListener('scroll',prog);prog();
// particles
var c=$('#bg'),x=c.getContext('2d'),P=[];function rs(){c.width=innerWidth;c.height=innerHeight}rs();addEventListener('resize',rs);
for(var i=0;i<60;i++)P.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2+.5,v:Math.random()*.4+.1});
(function f(){x.clearRect(0,0,c.width,c.height);P.forEach(function(p){p.y-=p.v;if(p.y<0){p.y=c.height;p.x=Math.random()*c.width}x.beginPath();x.arc(p.x,p.y,p.r,0,6.3);x.fillStyle='rgba(167,139,250,.5)';x.fill()});requestAnimationFrame(f)})();
// 3D tilt on .pt
$$('.pt').forEach(function(u){u.addEventListener('mousemove',function(e){var r=u.getBoundingClientRect(),a=(e.clientX-r.left)/r.width-.5,b=(e.clientY-r.top)/r.height-.5;u.style.transform='perspective(800px) rotateY('+a*10+'deg) rotateX('+(-b*10)+'deg)'});u.addEventListener('mouseleave',function(){u.style.transform=''})});
// image modal
var m=$('#modal');
function openModal(img,title,txt){$('#mimg').src=img;$('#mt').textContent=title;$('#mp').innerHTML=txt;m.classList.add('show')}
$$('.zoom').forEach(function(z){z.addEventListener('click',function(){openModal(z.dataset.img,z.dataset.title,z.dataset.txt)})});
m.addEventListener('click',function(e){if(e.target===m||e.target.className==='mx')m.classList.remove('show')});
addEventListener('keydown',function(e){if(e.key==='Escape')m.classList.remove('show')});
// fuels
$$('.fuel').forEach(function(f){f.addEventListener('click',function(){$$('.fuel').forEach(function(o){o.classList.remove('on')});f.classList.add('on');$('#fdesc').innerHTML=f.dataset.d})});
// search (opens a real web search in a new tab)
var sf=$('#sform');if(sf)sf.addEventListener('submit',function(e){e.preventDefault();var q=$('#sq').value.trim();if(!q)return;window.open('https://www.google.com/search?q='+encodeURIComponent(q+' '+(C.topic||'')),'_blank','noopener')});
$$('.srcs a[data-site]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var q=$('#sq').value.trim()||C.topic||'';var u=a.dataset.site==='scholar'?'https://scholar.google.com/scholar?q=':'https://www.google.com/search?q=site%3Aimo.org+';window.open(u+encodeURIComponent(q),'_blank','noopener')})});
// quiz
var Q=C.quiz||[],qi=0,sc=0,wrong=[],box=$('#quiz');
function rq(){
 if(qi>=Q.length){var p=Math.round(sc/Q.length*100);box.innerHTML='<div class="res"><div class="big">'+sc+' / '+Q.length+'</div><p>'+p+'% &middot; '+(p>=70?'Passed (pass mark 70%)':'Below the 70% pass mark. Review the sections and try again.')+'</p><button class="tog" id="rs">Try again</button></div>'+(wrong.length?'<h4 style="margin:20px 0 6px">Review</h4>'+wrong.map(function(w){return '<p style="margin:8px 0;color:#ddd6fe"><b style="color:#f87171">'+w.q+'</b><br>'+w.e+'</p>'}).join(''):'');$('#rs').onclick=function(){qi=0;sc=0;wrong=[];rq()};return}
 var q=Q[qi];
 box.innerHTML='<div class="qtop"><span>Question '+(qi+1)+' of '+Q.length+'</span><span>Score '+sc+'</span></div><div class="qbar"><i style="width:'+(qi/Q.length*100)+'%"></i></div><div class="qq">'+q.q+'</div>'+q.o.map(function(o,i){return '<button class="opt" data-i="'+i+'">'+o+'</button>'}).join('')+'<div class="qex" id="qex"></div><button class="tog qnext" id="qn">'+(qi==Q.length-1?'Finish':'Next')+'</button>';
 $$('.opt',box).forEach(function(b){b.onclick=function(){var i=+b.dataset.i;$$('.opt',box).forEach(function(o){o.disabled=true});$$('.opt',box)[q.a].classList.add('ok');if(i===q.a)sc++;else{b.classList.add('bad');wrong.push({q:q.q,e:q.e})}var ex=$('#qex');ex.style.display='block';ex.textContent=q.e;$('#qn').style.display='inline-block'}});
 $('#qn').onclick=function(){qi++;rq()};
}
if(box)rq();
})();
