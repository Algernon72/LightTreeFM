const menu=document.querySelector('#menu'),burger=document.querySelector('#burger');
function setMenu(open){
 menu.classList.toggle('open',open);
 burger.setAttribute('aria-expanded',open);
 burger.textContent=open?'×':'☰';
}
burger.onclick=()=>setMenu(!menu.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const scene=document.querySelector('.scene');
if(scene){
 const slides=[['LightTreeFM.png','LightTreeFM — Opening artwork'],['1 Main/RTG MAIN better.jpg','Main interface on RTG'],['3 TreeDuo/TreeDuo Actions.jpg','TreeDuo actions']];
 let current=0;
 const [prev,next,zoom]=document.querySelectorAll('.slidebar button');
 function move(n){
 current=(current+n+slides.length)%slides.length;
 scene.style.backgroundImage='url("IMAGES/'+slides[current][0]+'")';
 scene.classList.remove('swap');
 void scene.offsetWidth;
 if(current) scene.classList.add('swap');
 document.querySelector('output').textContent='0'+(current+1)+' / 03';
 }
 prev.onclick=()=>move(-1);
 next.onclick=()=>move(1);
 zoom.onclick=()=>openLightbox(...slides[current]);
}

