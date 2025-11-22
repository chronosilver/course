/* ========================= script.js ========================= */
(function(){
document.getElementById('year').textContent = new Date().getFullYear();
const burger=document.getElementById('burger');
const nav=document.getElementById('nav');
burger.addEventListener('click',()=>{nav.style.display=nav.style.display==='flex'?'none':'flex'});
const form=document.getElementById('contactForm');
const msg=document.getElementById('formMsg');
form.addEventListener('submit',(e)=>{
e.preventDefault();
msg.textContent='Отправляем...';
setTimeout(()=>{msg.textContent='Сообщение отправлено (фиктивно)';form.reset();},800);
});
})();