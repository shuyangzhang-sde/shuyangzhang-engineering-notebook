(() => {
 const root=document.getElementById('lookup-animation');
 if(!root)return;
 const play=document.getElementById('lookup-play');
 const seek=document.getElementById('lookup-seek');
 const db=document.getElementById('lookup-database');
 const fn=document.getElementById('lookup-lambda');
 const dot=document.getElementById('lookup-packet');
 const halo=document.getElementById('lookup-packet-halo');
 const line=document.getElementById('lookup-id-line');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const duration=4500;
 let time=0,playing=false,raf=0,last=0,visible=false,automatic=true;
 function render(){
  const moving=time>=1000&&time<2800;
  const fraction=Math.max(0,Math.min(1,(time-1000)/1800));
  const y=633-57*fraction;
  db.classList.toggle('is-active',time>=250&&time<1500);
  fn.classList.toggle('is-active',time>=2650&&time<4100);
  for(const el of [dot,halo])el.setAttribute('cy',String(y));
  dot.setAttribute('opacity',moving?'1':'0');
  halo.setAttribute('opacity',moving?'.16':'0');
  line.setAttribute('stroke-width',moving?'7':'5');
  seek.value=String(Math.round(time));
 }
 function tick(now){
  if(!playing)return;
  if(last)time=(time+Math.min(now-last,100))%duration;
  last=now;render();raf=requestAnimationFrame(tick);
 }
 function setPlaying(value){
  playing=value;cancelAnimationFrame(raf);last=0;
  play.textContent=playing?'暂停':'播放';
  play.setAttribute('aria-label',playing?'暂停动画':'播放动画');
  play.setAttribute('aria-pressed',String(playing));
  if(playing)raf=requestAnimationFrame(tick);
 }
 play.addEventListener('click',()=>{automatic=false;setPlaying(!playing);});
 document.getElementById('lookup-replay').addEventListener('click',()=>{automatic=false;time=0;render();setPlaying(true);});
 seek.addEventListener('input',()=>{automatic=false;setPlaying(false);time=Number(seek.value);render();});
 // The screenshot is lesson step 4/6. These controls step only its animation frames.
 document.getElementById('lookup-prev').addEventListener('click',()=>{automatic=false;setPlaying(false);time=Math.max(0,time-900);render();});
 document.getElementById('lookup-next').addEventListener('click',()=>{automatic=false;setPlaying(false);time=Math.min(duration,time+900);render();});
 const observer=new IntersectionObserver(entries=>{
  visible=entries[0].isIntersecting;
  if(!visible)setPlaying(false);
  else if(automatic&&!reduced.matches&&!document.hidden)setPlaying(true);
 },{threshold:.1});
 observer.observe(root);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)setPlaying(false);else if(visible&&automatic&&!reduced.matches)setPlaying(true);});
 render();
})();