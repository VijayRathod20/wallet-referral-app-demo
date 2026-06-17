/* ===== Admin panel — page navigation & interactions ===== */
const titles = {
  dashboard:'Dashboard', users:'User Management', deposits:'Deposit Management',
  withdrawals:'Withdrawal Management', referral:'Referral Management',
  notifications:'Notification Management', reports:'Reports'
};

function nav(id){
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.nav-i').forEach(n => n.classList.toggle('active', n.dataset.p === id));
  document.getElementById('topTitle').textContent = titles[id] || 'Dashboard';
  if(window.innerWidth <= 820) closeNav();
  window.scrollTo(0,0);
}

function toggleNav(){
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('backdrop').classList.toggle('show');
}
function closeNav(){
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('backdrop').classList.remove('show');
}

/* Filter tab buttons (visual only in demo) */
document.querySelectorAll('.tabwrap .f').forEach(group => {
  group.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      group.querySelectorAll('button').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
    });
  });
});

let t;
function toast(msg){
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(t); t = setTimeout(() => el.classList.remove('show'), 2200);
}
