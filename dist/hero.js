function drag(el,move){
 let last;el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);last=e.clientX};
 el.onpointermove=e=>{if(last!=null){move((e.clientX-last)*.014);last=e.clientX}};el.onlostpointercapture=()=>last=null
}
document.fonts.ready.then(async()=>{
 const el=$('hero3'),art=el.parentNode,reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let active=true,offset=0,frame=0;
 function fallback(){active=false;art.closest('.stage').classList.remove('live');art.classList.remove('ready');el.hidden=true}
 el.addEventListener('webglcontextlost',fallback);
 try{
 const model=await jersey(el);art.closest(".stage").classList.add("live");
 function draw(){
 frame=0;if(!active)return;
 const box=art.getBoundingClientRect();
 if(box.bottom<0||box.top>innerHeight)return;
 const zone=art.closest(".stage");const span=zone.offsetHeight-art.closest(".hero").offsetHeight;const t=reduce.matches?0:Math.min(1,Math.max(0,span?(-zone.getBoundingClientRect().top/span):((Math.min(innerHeight*.35,300)-box.top)/(box.height*.72))));
 try{model.draw(-.29+offset+t*3.65,.15-.26*t);art.classList.add('ready');art.closest('.stage').classList.add('live')}catch{fallback()}
 }
 function schedule(){if(!frame&&active)frame=requestAnimationFrame(draw)}
 drag(el,d=>{offset+=d;schedule()});addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);draw()
 }catch{fallback()}
})
