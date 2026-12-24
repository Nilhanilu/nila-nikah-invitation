const pages = [...document.querySelectorAll('.page')];
const music = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
let currentPage = 0;
function showPage(index){
  currentPage = Math.max(0, Math.min(index, pages.length - 1));
  pages.forEach((page, i) => page.classList.toggle('active', i === currentPage));
  window.scrollTo({top:0,behavior:'smooth'});
}
async function startMusic(){
  try { await music.play(); musicToggle.classList.add('playing'); }
  catch(error) { musicToggle.classList.remove('playing'); }
}
document.getElementById('openInvitation').addEventListener('click', async () => { await startMusic(); showPage(1); });
document.querySelectorAll('.next').forEach(button => button.addEventListener('click', () => showPage(currentPage + 1)));
document.querySelectorAll('.prev').forEach(button => button.addEventListener('click', () => showPage(currentPage - 1)));
document.getElementById('backToStart').addEventListener('click', () => showPage(0));
musicToggle.addEventListener('click', async () => {
  if (music.paused) await startMusic();
  else { music.pause(); musicToggle.classList.remove('playing'); }
});
const target = new Date('2027-01-17T11:30:00+05:30').getTime();
function updateCountdown(){
  let remaining = Math.max(0, target - Date.now());
  const day = 86400000, hour = 3600000, minute = 60000;
  const values = {days:Math.floor(remaining/day),hours:Math.floor((remaining%day)/hour),minutes:Math.floor((remaining%hour)/minute),seconds:Math.floor((remaining%minute)/1000)};
  Object.entries(values).forEach(([id,value]) => document.getElementById(id).textContent = String(value).padStart(2,'0'));
}
updateCountdown(); setInterval(updateCountdown,1000);
document.getElementById('shareWhatsApp').addEventListener('click', () => {
  const url = window.location.href;
  const message = `You are warmly invited to the Nikah of Nilha.M.R and Muhammed Hashir.K on 17 January 2027 at 11:30 AM, at Lions Community Hall, Kalamasshery. View the invitation: ${url}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(message)}`,'_blank','noopener');
});
