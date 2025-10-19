// Apply custom message
document.getElementById('applyBtn').addEventListener('click', ()=>{
const t = document.getElementById('customMessage').value.trim();
document.getElementById('displayText').textContent = t || 'Chúc bạn một ngày 20/10 thật vui vẻ và hạnh phúc!';
});


// Print / Save
document.getElementById('printBtn').addEventListener('click', ()=>{
window.print();
});


// Simple petals animation (no external libs)
const petals = document.getElementById('petals');
const colors = ['#ffc1dc','#ffd6ea','#ff9cc2','#fff0f6'];
function makePetal(){
const el = document.createElement('div');
el.className='petal';
const size = 14 + Math.random()*28;
el.style.width = size+'px';
el.style.height = size+'px';
el.style.left = (Math.random()*100)+'%';
el.style.top = '-20px';
el.style.opacity = 0.9*Math.random()+0.1;
el.style.transform = 'translateY(-10vh) rotate('+ (Math.random()*360) +'deg)';
el.style.background = colors[Math.floor(Math.random()*colors.length)];
el.style.borderRadius = '50% 50% 45% 55%';
const duration = 6 + Math.random()*6;
el.style.animation = 'fall '+duration+'s linear forwards';
el.style.zIndex = 9999;
petals.appendChild(el);
setTimeout(()=>el.remove(), (duration+0.5)*1000);
}
setInterval(makePetal, 350);


// Allow replacing gallery images by drag & drop (mobile: file picker)
const gallery = document.getElementById('gallery');
gallery.addEventListener('click', (e)=>{
if(!e.target.classList.contains('photo')) return;
const url = prompt('Dán URL ảnh mới (hoặc để trống để dùng ảnh mặc định):');
if(url) e.target.style.backgroundImage = `url('${url}')`;
});


// Small accessibility: keyboard shortcut to focus message
window.addEventListener('keydown', (e)=>{ if(e.key==='m'||e.key==='M'){ document.getElementById('customMessage').focus(); }});