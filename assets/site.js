(function(){
var d=document,WA='https://wa.me/905417456557?text=';
var b=d.querySelector('.burger'),n=d.querySelector('.nav');
var menu=function(o){n.classList.toggle('open',o);d.documentElement.classList.toggle('lock',o);b.setAttribute('aria-expanded',o);b.textContent=o?'Kapat':'Menü'};
b.addEventListener('click',function(){menu(!n.classList.contains('open'))});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){menu(false);b.focus()}});
matchMedia('(min-width:941px)').addEventListener('change',function(e){if(e.matches)menu(false)});

/* E-katalog: kaydırılan sayfalar */
var v=d.querySelector('.viewer');
if(v){
 var st=v.querySelector('.stage'),fg=st.children,sl=v.querySelector('select'),bt=v.querySelectorAll('[data-go]'),pg=1;
 var calmV=matchMedia('(prefers-reduced-motion:reduce)').matches;
 var mark=function(p){pg=p;sl.value=p;bt[0].disabled=p<2;bt[1].disabled=p>=fg.length;[p,p+1].forEach(function(k){if(fg[k-1])fg[k-1].firstChild.loading='eager'});history.replaceState(null,'',p>1?'#sayfa-'+p:location.pathname)};
 var go=function(p,jump){p=Math.max(1,Math.min(fg.length,p));mark(p);st.scrollTo({left:(p-1)*st.clientWidth,behavior:jump||calmV?'instant':'smooth'})};
 bt.forEach(function(x){x.addEventListener('click',function(){go(pg+ +x.dataset.go)})});
 sl.addEventListener('change',function(){go(+sl.value,true)});
 d.addEventListener('keydown',function(e){if(e.target===sl||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='ArrowRight'){e.preventDefault();go(pg+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(pg-1)}});
 var tm;st.addEventListener('scroll',function(){clearTimeout(tm);tm=setTimeout(function(){var p=Math.round(st.scrollLeft/st.clientWidth)+1;if(p!==pg)mark(p)},120)});
 addEventListener('resize',function(){go(pg,true)});
 var fs=v.querySelector('.fs');if(v.requestFullscreen)fs.addEventListener('click',function(){d.fullscreenElement?d.exitFullscreen():v.requestFullscreen()});else fs.hidden=true;
 d.addEventListener('fullscreenchange',function(){fs.textContent=d.fullscreenElement?'Tam ekrandan çık':'Tam ekran';setTimeout(function(){go(pg,true)},80)});
 var fromHash=function(){var hs=location.hash.match(/^#sayfa-(\d+)$/);go(hs?+hs[1]:1,true)};
 addEventListener('hashchange',fromHash);fromHash();
 addEventListener('load',function(){for(var i=0;i<fg.length;i++)fg[i].firstChild.loading='eager'});
}

/* Paket yay: her yay yalnızca üzerindeki yükle çöker */
var s=d.getElementById('yay');
if(s){
 var N=17,W=680,B=300,step=W/N,ps=[],top=s.querySelector('.top'),cur=[],tgt=[],run=0;
 var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 for(var i=0;i<N;i++){var p=d.createElementNS('http://www.w3.org/2000/svg','path');s.insertBefore(p,top);ps.push(p);cur[i]=0}
 var rest=function(x){return 62*Math.exp(-Math.pow((x-250)/85,2))+38*Math.exp(-Math.pow((x-470)/70,2))};
 var set=function(f){for(var i=0;i<N;i++)tgt[i]=f(step*(i+.5));if(!run)run=requestAnimationFrame(tick)};
 var draw=function(){
  var t='';
  for(var i=0;i<N;i++){
   var x=step*(i+.5),y=100+cur[i],h=B-y,q='M'+(x-13)+' '+y+'H'+(x+13),k=6;
   for(var j=0;j<k;j++){var a=y+h*j/k,z=y+h*(j+1)/k,l=j%2?-1:1;q+='M'+(x+13*l)+' '+a+'C'+(x+13*l)+' '+(a+z)/2+' '+(x-13*l)+' '+(a+z)/2+' '+(x-13*l)+' '+z}
   ps[i].setAttribute('d',q+'M'+(x-13)+' '+B+'H'+(x+13));
   t+=(i?' L':'M')+x+' '+(y-14);
  }
  top.setAttribute('d',t);
 };
 var tick=function(){var m=0;for(var i=0;i<N;i++){var v=tgt[i]-cur[i];cur[i]+=calm?v:v*.16;m=Math.max(m,Math.abs(v))}draw();run=m>.3&&!calm?requestAnimationFrame(tick):0};
 for(i=0;i<N;i++)cur[i]=rest(step*(i+.5));draw();
 s.addEventListener('pointermove',function(e){var r=s.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W;set(function(a){return 92*Math.exp(-Math.pow((a-x)/62,2))})});
 s.addEventListener('pointerleave',function(){set(rest)});
}

/* Form: veri saklanmaz, WhatsApp mesajı hazırlanır */
var f=d.querySelector('form');
if(f)f.addEventListener('submit',function(e){
 e.preventDefault();var t=['Merhaba, web sitenizden yazıyorum.'];
 new FormData(f).forEach(function(v,k){if(String(v).trim())t.push(k+': '+v)});
 location.href=WA+encodeURIComponent(t.join('\n'));
});
})();
