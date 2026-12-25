function drag(el,move){
 let last;el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);last=e.clientX};
 el.onpointermove=e=>{if(last!=null){move((e.clientX-last)*.014);last=e.clientX}};el.onlostpointercapture=()=>last=null
}
(async()=>{
 const el=$('hero3'),art=el.parentNode,zone=art.closest('.stage'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let active=true,offset=0,frame=0;
 function fallback(){active=false;zone.classList.remove('live');art.classList.remove('ready');el.hidden=true}
 el.addEventListener('webglcontextlost',fallback);
 try{
 await document.fonts.ready;
 const model=await jersey(el);
 if(!active)return;
 zone.classList.add('live');
 function draw(){
 frame=0;if(!active)return;
 const box=art.getBoundingClientRect();
 if(box.bottom<0||box.top>innerHeight||!box.width)return;
 const span=zone.offsetHeight-art.closest('.hero').offsetHeight;
 const progress=span? -zone.getBoundingClientRect().top/span:
 Math.min(scrollY,Math.min(innerHeight*.35,300)-box.top)/(box.height*.72);
 const t=reduce.matches?0:Math.min(1,Math.max(0,progress));
 try{model.draw(-.29+offset+t*3.65,.15-.26*t);art.classList.add('ready')}catch{fallback()}
 }
 function schedule(){if(!frame&&active)frame=requestAnimationFrame(draw)}
 drag(el,d=>{offset+=d;schedule()});addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);reduce.addEventListener('change',schedule);draw()
 }catch{fallback()}
})()
