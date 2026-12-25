(function(){
var d=document,WA='https://wa.me/905417456557?text=';
var b=d.querySelector('.burger'),n=d.querySelector('.nav');
var menu=function(o){n.classList.toggle('open',o);d.documentElement.classList.toggle('lock',o);b.setAttribute('aria-expanded',o);b.textContent=o?'Kapat':'Menü'};
b.addEventListener('click',function(){menu(!n.classList.contains('open'))});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){menu(false);b.focus()}});
matchMedia('(min-width:941px)').addEventListener('change',function(e){if(e.matches)menu(false)});

/* Ürün penceresi */
var g=d.querySelector('dialog');
if(g&&g.showModal){
 d.querySelectorAll('a.card[data-t]').forEach(function(c){c.addEventListener('click',function(e){
  e.preventDefault();
  var i=c.querySelector('img'),m=g.querySelector('img');m.src=c.href;m.alt=i.alt;
  g.querySelector('h2').textContent=c.dataset.t;
  g.querySelector('p').textContent=c.dataset.x;
  var u=g.querySelector('ul');u.textContent='';
  (c.dataset.f?c.dataset.f.split('|'):[]).forEach(function(f){var l=d.createElement('li');l.textContent=f;u.appendChild(l)});
  u.hidden=!c.dataset.f;
  g.querySelector('.btn').href=WA+encodeURIComponent('Merhaba, '+c.dataset.t+' hakkında bilgi almak istiyorum.');
  g.showModal();
 })});
 g.querySelector('.x').addEventListener('click',function(){g.close()});
 g.addEventListener('click',function(e){if(e.target===g)g.close()});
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
