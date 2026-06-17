/* ===== WalletPay demo — screen navigation & interactions ===== */

const titles = {
  dashboard: ['Hi, Rahul 👋', 'ID: WP-100245'],
  wallet:    ['My Wallet', 'Balance & history'],
  deposit:   ['Deposit', 'Add money to wallet'],
  withdraw:  ['Withdraw', 'Request a payout'],
  referral:  ['Refer & Earn', 'Invite & grow your team'],
  profile:   ['Profile', 'Account settings'],
  notifications: ['Notifications', 'Updates & alerts'],
};

function go(id){
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const v = document.getElementById(id);
  if(v) v.classList.add('active');

  // app bar text
  const [t, s] = titles[id] || titles.dashboard;
  document.getElementById('barTitle').textContent = t;
  document.getElementById('barSub').textContent = s;

  // bottom tab highlight (only for primary tabs)
  document.querySelectorAll('.tabbar a[data-tab]').forEach(a =>
    a.classList.toggle('active', a.dataset.tab === id));

  document.querySelector('.body').scrollTop = 0;
}

/* ===== Login flow ===== */
function sendOtp(){
  document.getElementById('otpTo').textContent = document.getElementById('mobile').value;
  document.getElementById('step-mobile').classList.add('hide');
  document.getElementById('step-otp').classList.remove('hide');
}
function enterApp(){
  document.getElementById('login').style.display = 'none';
  go('dashboard');
}
function logout(){
  document.getElementById('login').style.display = 'flex';
  document.getElementById('step-otp').classList.add('hide');
  document.getElementById('step-mobile').classList.remove('hide');
}

/* ===== Toast ===== */
let toastTimer;
function toast(msg){
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

/* OTP auto-advance for nicer feel */
document.querySelectorAll('.otp-row input').forEach((inp, i, all) => {
  inp.addEventListener('input', () => { if(inp.value && all[i+1]) all[i+1].focus(); });
});
