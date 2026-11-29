(() => {
let step=0;
const nodes=[...document.querySelectorAll('[data-step-node]')];
const prev=document.getElementById('btree-prev'),next=document.getElementById('btree-next'),reset=document.getElementById('btree-reset'),progress=document.getElementById('btree-progress');
function draw(){nodes.forEach(n=>n.classList.toggle('active',Number(n.dataset.stepNode)<=step));document.querySelector('.btree-step').style.visibility=step===0?'visible':'hidden';prev.disabled=step===0;next.disabled=step===2;progress.textContent=`${step+1} / 3`;}
prev.addEventListener('click',()=>{step=Math.max(0,step-1);draw();});
next.addEventListener('click',()=>{step=Math.min(2,step+1);draw();});
reset.addEventListener('click',()=>{step=0;draw();});draw();
})();