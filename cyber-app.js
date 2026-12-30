const firebaseConfig = {
  apiKey: "AIzaSyCyvdFCewvjweOVpVgN3rLJaysLKHDGAes",
  authDomain: "ultimate-flame-gas-centr-65cc3.firebaseapp.com",
  databaseURL: "https://ultimate-flame-gas-centr-65cc3-default-rtdb.firebaseio.com",
  projectId: "ultimate-flame-gas-centr-65cc3",
  storageBucket: "ultimate-flame-gas-centr-65cc3.appspot.com",
  messagingSenderId: "1027793228898",
  appId: "1:1027793228898:web:381b830537c93703e96d3b"
};

let db;
let currentUser = null;
let viewDate = new Date();
let monthViewDate = new Date();
const sales = [];
const mpesaTransactions = [];
const expenses = [];
const CATS = ["Cyber","FIFA","GTA"];
let mpesaData = {float:5, cash:10000, transactions:[]};

// ── Firebase ──────────────────────────────────────────────────
function initFirebase() {
  try {
    if (typeof firebase === 'undefined') { showFirebaseError("Firebase SDK not loaded"); return; }
    if (firebase.apps.length === 0) firebase.initializeApp(firebaseConfig);
    db = firebase.database();
    setSyncStatus("Connected", "synced");
  } catch (err) {
    showFirebaseError("Firebase error: " + err.message);
    setSyncStatus("Offline", "error");
  }
}
// ── Helpers ───────────────────────────────────────────────────
function fmt(n){ return Number(n).toLocaleString("en-KE"); }
function initials(n){ return n.split(" ").map(w=>w[0]).join("").toUpperCase().slice(0,2); }
function fmtDate(d){ return d.toLocaleDateString("en-KE",{weekday:"short",day:"2-digit",month:"short",year:"numeric"}); }
function fmtDT(d){ return d.toLocaleDateString("en-KE",{day:"2-digit",month:"short",year:"numeric"})+" "+d.toLocaleTimeString("en-KE",{hour:"2-digit",minute:"2-digit"}); }
function fmtDateYMD(d){ return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
function todayYMD(){ return fmtDateYMD(new Date()); }

function toast(msg){
  const t=document.getElementById("toast");
  t.textContent=msg; t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),2500);
}
function setSyncStatus(label,status){
  const el=document.getElementById("sync-status");
  el.textContent=(status==="syncing"?"🔄 ":"")+label;
  el.className="sync-status "+status;
}
function showFirebaseError(msg){
  const el=document.getElementById("firebase-err");
  el.textContent=msg; el.classList.add("show");
  setTimeout(()=>el.classList.remove("show"),5000);
}

// ── Commission / Comment ──────────────────────────────────────
function getCommission(total){
  if(total>=10000)return{amount:500,label:"🏆 KSh 500 Commission!"};
  if(total>=9000) return{amount:450,label:"🏆 KSh 450 Commission!"};
  if(total>=8000) return{amount:400,label:"🏆 KSh 400 Commission!"};
  if(total>=7000) return{amount:350,label:"🏆 KSh 350 Commission!"};
  if(total>=6000) return{amount:300,label:"🏆 KSh 300 Commission!"};
  if(total>=5000) return{amount:250,label:"🏆 KSh 250 Commission!"};
  if(total>=4000) return{amount:200,label:"🏆 KSh 200 Commission!"};
  if(total>=3000) return{amount:150,label:"🏆 KSh 150 Commission!"};
  if(total>=2000) return{amount:100,label:"🏆 KSh 100 Commission!"};
  if(total>=1000) return{amount:50, label:"⭐ KSh 50 Commission!"};
  return{amount:0,label:total>=500?"Almost there!":"No commission yet"};
}
function getComment(total){
  if(total>=10000)return'<span class="comment-excellent">🏆 Legendary!</span>';
  if(total>=9000) return'<span class="comment-excellent">🏆 Superstar!</span>';
  if(total>=8000) return'<span class="comment-excellent">🏆 Rockstar!</span>';
  if(total>=7000) return'<span class="comment-excellent">🏆 Champion!</span>';
  if(total>=6000) return'<span class="comment-excellent">🏆 Hero!</span>';
  if(total>=5000) return'<span class="comment-excellent">🏆 Genius!</span>';
  if(total>=4000) return'<span class="comment-excellent">🏆 Top performer!</span>';
  if(total>=3000) return'<span class="comment-excellent">🌟 Excellent!</span>';
  if(total>=2000) return'<span class="comment-excellent">✨ Excellent!</span>';
  if(total>=1000) return'<span class="comment-good">👍 Better!</span>';
  return'<span class="comment-poor">⚠️ Poor</span>';
}

// ── Login ─────────────────────────────────────────────────────
function loginError(msg){
  document.getElementById("login-err").textContent = msg;
}

function doLogin(){
  const email = document.getElementById("login-email").value.trim();
  const pass = document.getElementById("login-pass").value;
  if(!email || !pass){ loginError("Enter your email and password"); return; }
  loginError("");
  const auth = firebase.auth();
  // SESSION: closing the browser signs the user out
  auth.setPersistence(firebase.auth.Auth.Persistence.SESSION)
    .then(() => auth.signInWithEmailAndPassword(email, pass))
    .then(() => { document.getElementById("login-pass").value = ""; })
    .catch(() => loginError("Sign in failed. Check your details and connection."));
}

let signupMode = false;
let creating = false;

function submitLogin(){
  if(signupMode) createAccount(); else doLogin();
}

function toggleSignup(){
  signupMode = !signupMode;
  document.getElementById("signup-fields").style.display = signupMode ? "block" : "none";
  document.getElementById("forgot-link").style.display = signupMode ? "none" : "block";
  document.getElementById("login-btn").textContent = signupMode ? "Create account" : "Sign In";
  document.getElementById("mode-link").textContent = signupMode ? "Back to sign in" : "Create an account";
  loginError("");
}

function createAccount(){
  const name = document.getElementById("signup-name").value.trim();
  const role = document.getElementById("signup-role").value;
  const email = document.getElementById("login-email").value.trim();
  const pass = document.getElementById("login-pass").value;
  if(name.length < 2 || !email || pass.length < 8){
    loginError("Enter a username, email and a password of 8+ characters");
    return;
  }
  const auth = firebase.auth();
  creating = true;   // stops watchAuth signing out before the request is saved
  auth.setPersistence(firebase.auth.Auth.Persistence.SESSION)
    .then(() => auth.createUserWithEmailAndPassword(email, pass))
    .then(({ user }) => db.ref("pending/" + user.uid)
      .set({ name, role, email: user.email, time: Date.now() })
      .catch(err => user.delete().then(() => { throw err; })))
    .then(() => auth.signOut())
    .then(() => {
      toggleSignup();
      document.getElementById("login-pass").value = "";
      loginError("Account created. Wait for the CEO to approve it.");
    })
    .catch(err => loginError(err.code === "auth/email-already-in-use"
      ? "That email already has an account. Sign in instead."
      : "Could not create the account. Try again."))
    .finally(() => { creating = false; });
}

function forgotPassword(){
  const email = document.getElementById("login-email").value.trim();
  if(!email){ loginError("Type your email first"); return; }
  firebase.auth().sendPasswordResetEmail(email)
    .then(() => loginError("If that email has an account, a reset link has been sent. Check spam too."))
    .catch(() => loginError("Could not send the reset link. Check the email."));
}

function watchRequests(){
  db.ref("pending").on("value", snap => {
    const list = Object.entries(snap.val() || {});
    const field = "padding:8px;border:1px solid #d1d5db;border-radius:6px;";
    document.getElementById("signup-requests").innerHTML = list.length ?
      `<div class="log-title" style="margin-bottom:8px;">Accounts waiting for approval (${list.length})</div>` +
      list.map(([uid, p]) => `
      <div style="border:1px solid #93c5fd;border-radius:8px;padding:10px;margin-bottom:8px;font-size:13px;">
        <div style="margin-bottom:6px;">${esc(p.email)} (asked for ${esc(p.role)})</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <input id="req-name-${uid}" value="${esc(p.name)}" aria-label="Username" style="${field}"/>
          <select id="req-role-${uid}" aria-label="Role" style="${field}">
            ${["Staff","Operations Manager"].map(r => `<option${r === p.role ? " selected" : ""}>${r}</option>`).join("")}
          </select>
          <button class="date-btn" onclick="approveUser('${uid}')">Approve</button>
          <button class="date-btn secondary" onclick="rejectUser('${uid}')">Reject</button>
        </div>
      </div>`).join("") : "";
  }, err => showFirebaseError("Failed to load requests: " + err.message));
}

function approveUser(uid){
  const name = document.getElementById("req-name-" + uid).value.trim();
  const role = document.getElementById("req-role-" + uid).value;
  if(!name){ toast("Enter a username"); return; }
  db.ref("users").once("value").then(snap => {
    const taken = Object.values(snap.val() || {}).some(u => String(u.name).toLowerCase() === name.toLowerCase());
    if(taken){ toast("That username is taken. Change it first."); return; }
    return db.ref().update({ ["users/" + uid]: { name, role }, ["pending/" + uid]: null })
      .then(() => toast("Approved: " + name));
  }).catch(err => showFirebaseError("Approval failed: " + err.message));
}

function rejectUser(uid){
  if(!confirm("Reject this request?")) return;
  db.ref("pending/" + uid).remove()
    .catch(err => showFirebaseError("Reject failed: " + err.message));
}

function watchAuth(){
  firebase.auth().onAuthStateChanged(user => {
    if(!user || creating) return;
    // the name and role come from the database, which only the owner can edit
    db.ref("users/" + user.uid).once("value").then(snap => {
      const profile = snap.val();
      if(!profile) throw new Error("no profile");
      // "T.J" and "TJ" are the same person in these records
      currentUser = { name: String(profile.name).replace(/\./g, ""), role: profile.role === "CEO" ? "CEO" : "staff" };
      launchApp();
    }).catch(() => {
      db.ref("pending/" + user.uid).once("value")
        .then(s => s.exists()).catch(() => false)
        .then(waiting => {
          firebase.auth().signOut();
          loginError(waiting ? "Your account is waiting for CEO approval."
            : "This account has no access. Ask the CEO.");
        });
    });
  });
}

function doLogout(){
  // reload so no sales data stays in memory or on screen
  firebase.auth().signOut().then(() => location.reload());
}

function esc(t){
  return String(t || "").replace(/[&<>"']/g, ch => "&#" + ch.charCodeAt(0) + ";");
}

function launchApp(){
  document.getElementById("login-screen").classList.remove("active");
  document.getElementById("app-screen").classList.add("active");
  document.getElementById("av-initials").textContent=initials(currentUser.name);
  document.getElementById("bar-name").textContent=currentUser.name;
  document.getElementById("bar-role").textContent=currentUser.role==="CEO"?"CEO":"Staff";
  document.getElementById("bar-date").textContent=fmtDate(new Date());
  const isCEO=currentUser.role==="CEO";
  document.getElementById("staff-section").style.display=isCEO?"none":"block";
  document.getElementById("CEO-section").style.display=isCEO?"block":"none";
  loadDataFromFirebase();
  if(isCEO){ initCEODash(); watchRequests(); }
}

// ── Firebase load ─────────────────────────────────────────────
function loadDataFromFirebase(){
  setSyncStatus("Loading...","syncing");

  // Sales listener
  db.ref("cyber_sales").on("value", snapshot=>{
    sales.length=0;
    const data=snapshot.val();
    if(data) Object.entries(data).forEach(([id,sale])=>sales.push({...sale,id}));
    if(currentUser.role==="CEO"){
      renderCEODash();
      renderMonthlyDash();
      renderExpensesTable();
      renderProfitDash();
    } else {
      renderStaffDash();
    }
    setSyncStatus("Synced","synced");
  }, err=>{ showFirebaseError("Load failed: "+err.message); });

  // M-Pesa ledger listener (SOURCE OF TRUTH for float/cash)
  db.ref("mpesa_ledger").on("value", snapshot=>{
    const data=snapshot.val();
    if(data){
      mpesaData={
        float: parseFloat(data.float) || 5,
        cash: parseFloat(data.cash) || 10000,
        transactions: data.transactions || []
      };
    }
    if(currentUser.role==="CEO") updateMpesaDashboard();
    else renderStaffDash();
  });

  // M-Pesa transactions listener (updates transaction list only, doesn't recalculate float/cash)
  db.ref("mpesa_transactions").on("value", snapshot=>{
    mpesaTransactions.length=0;
    const data=snapshot.val();
    if(data) Object.entries(data).forEach(([id,trx])=>mpesaTransactions.push({...trx,id}));
    if(currentUser.role==="staff") renderStaffDash();
  });

  // Expenses listener
  if(currentUser.role==="CEO") db.ref("cyber_expenses").on("value", snapshot=>{
    expenses.length=0;
    const data=snapshot.val();
    if(data) Object.entries(data).forEach(([id,exp])=>expenses.push({...exp,id}));
    if(currentUser.role==="CEO"){
      renderExpensesTable();
      renderProfitDash();
    }
  });
}

function loadMpesaData(){
  const today=fmtDateYMD(new Date());
  const todayTrx=mpesaTransactions.filter(t=>t.date===today);
  
  // Find the last transaction from before today
  const previousTrx=mpesaTransactions.filter(t=>t.date<today).sort((a,b)=>b.time-a.time);
  
  if(!todayTrx.length){
    // No transactions today
    if(previousTrx.length>0){
      // Use last transaction from previous day as starting point for today
      const lastPreviousTrx=previousTrx[0];
      mpesaData={
        float: lastPreviousTrx.float,
        cash: lastPreviousTrx.cash,
        transactions: []
      };
    }
    // else keep defaults (first day ever)
    return;
  }
  
  // We have transactions today - calculate ending balance
  let baseFloat=5, baseCash=10000;
  
  // If there are previous transactions, use the last one as starting point
  if(previousTrx.length>0){
    const lastPreviousTrx=previousTrx[0];
    baseFloat=lastPreviousTrx.float;
    baseCash=lastPreviousTrx.cash;
  }
  
  // Calculate today's ending balance from today's transactions
  const todayTrxSorted=todayTrx.sort((a,b)=>a.time-b.time);
  todayTrxSorted.forEach(t=>{
    if(t.type==='deposit'){
      baseFloat-=t.amount;
      baseCash+=t.amount;
    } else if(t.type==='withdraw'){
      baseFloat+=t.amount;
      baseCash-=t.amount;
    }
  });
  
  mpesaData={float: baseFloat, cash: baseCash, transactions: todayTrx};
}

// ── Staff Tab switch ──────────────────────────────────────────
function switchStaffTab(cat,btn){
  document.querySelectorAll(".cat-tab").forEach(b=>b.classList.remove("active"));
  document.querySelectorAll(".tab-panel").forEach(p=>p.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("tab-"+cat).classList.add("active");
}

// ── Record sale ───────────────────────────────────────────────
function recordAmount(category){
  const catKey=category.toLowerCase();
  const cash=parseInt(document.getElementById(catKey+"-cash").value)||0;
  const till=parseInt(document.getElementById(catKey+"-till").value)||0;
  if(cash===0 && till===0){ toast("Enter at least one amount"); return; }
  setSyncStatus("Recording...","syncing");
  const newSale={
    employee:currentUser.name, category,
    cash, till, total:cash+till,
    time:Date.now(), date:fmtDateYMD(new Date())
  };
  db.ref("cyber_sales").push().set(newSale).then(()=>{
    toast(category+" recorded!");
    document.getElementById(catKey+"-cash").value="";
    document.getElementById(catKey+"-till").value="";
    setSyncStatus("Synced","synced");
  }).catch(err=>{ showFirebaseError("Save failed"); setSyncStatus("Error","error"); });
}

// ── Staff M-Pesa Date Navigation ──────────────────────────
let staffMpesaViewDate=new Date();

function initStaffMpesaDate(){
  staffMpesaViewDate=new Date(new Date().getFullYear(),new Date().getMonth(),new Date().getDate());
  document.getElementById("staff-mpesa-date-picker").value=fmtDateYMD(staffMpesaViewDate);
  updateStaffMpesaDateLabel();
  renderStaffMpesaDashByDate();
}

function updateStaffMpesaDateLabel(){
  const todayStr=fmtDateYMD(new Date());
  const viewStr=fmtDateYMD(staffMpesaViewDate);
  let label=fmtDate(staffMpesaViewDate);
  if(viewStr===todayStr) label="📅 Today — "+fmtDate(staffMpesaViewDate);
  document.getElementById("staff-mpesa-date-label").textContent=label;
}

function changeStaffMpesaDate(){
  const val=document.getElementById("staff-mpesa-date-picker").value;
  if(!val) return;
  const [y,m,d]=val.split("-");
  staffMpesaViewDate=new Date(parseInt(y),parseInt(m)-1,parseInt(d));
  updateStaffMpesaDateLabel();
  renderStaffMpesaDashByDate();
}

function goToStaffPrevDay(){
  staffMpesaViewDate=new Date(staffMpesaViewDate.getFullYear(),staffMpesaViewDate.getMonth(),staffMpesaViewDate.getDate()-1);
  document.getElementById("staff-mpesa-date-picker").value=fmtDateYMD(staffMpesaViewDate);
  updateStaffMpesaDateLabel();
  renderStaffMpesaDashByDate();
}

function goToStaffToday(){
  staffMpesaViewDate=new Date(new Date().getFullYear(),new Date().getMonth(),new Date().getDate());
  document.getElementById("staff-mpesa-date-picker").value=fmtDateYMD(staffMpesaViewDate);
  updateStaffMpesaDateLabel();
  renderStaffMpesaDashByDate();
}

function renderStaffMpesaDashByDate(){
  const dateStr=fmtDateYMD(staffMpesaViewDate);
  const todayStr=fmtDateYMD(new Date());
  const filtered=mpesaTransactions.filter(t=>t.date===dateStr).sort((a,b)=>b.time-a.time);
  
  const logMpesa=document.getElementById("log-mpesa");
  if(!filtered.length){
    logMpesa.innerHTML=`<tr><td colspan="8" class="empty-box">No transactions on this date</td></tr>`;
  } else {
    logMpesa.innerHTML=filtered.map((t,i)=>{
      const d=new Date(t.time);
      const dateTime=d.toLocaleString('en-KE',{month:'short',day:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit'});
      return `<tr><td>${i+1}</td><td>${dateTime}</td><td>${esc(t.employee)}</td><td><span class="type-badge type-${t.type}">${t.type==="deposit"?"DEPOSIT":"WITHDRAWAL"}</span></td><td>${t.code||"-"}</td><td>KSh ${fmt(t.amount)}</td><td>KSh ${fmt(t.float)}</td><td>KSh ${fmt(t.cash)}</td></tr>`;
    }).join("");
  }
  
  // Update balances
  if(dateStr===todayStr){
    // Today - show current ending balance
    document.getElementById("staff-mpesa-float").textContent=mpesaData.float.toLocaleString('en-US',{maximumFractionDigits:0});
    document.getElementById("staff-mpesa-cash").textContent=mpesaData.cash.toLocaleString('en-US',{maximumFractionDigits:0});
    document.getElementById("staff-mpesa-total-bal").textContent=(mpesaData.float+mpesaData.cash).toLocaleString('en-US',{maximumFractionDigits:0});
  } else if(filtered.length>0){
    // Past date with transactions - show ending balance from last transaction
    const lastTrx=filtered[0];
    document.getElementById("staff-mpesa-float").textContent=lastTrx.float.toLocaleString('en-US',{maximumFractionDigits:0});
    document.getElementById("staff-mpesa-cash").textContent=lastTrx.cash.toLocaleString('en-US',{maximumFractionDigits:0});
    document.getElementById("staff-mpesa-total-bal").textContent=(lastTrx.float+lastTrx.cash).toLocaleString('en-US',{maximumFractionDigits:0});
  } else {
    // Past date with no transactions - show starting balance from previous day
    const previousTrx=mpesaTransactions.filter(t=>t.date<dateStr).sort((a,b)=>b.time-a.time);
    if(previousTrx.length>0){
      const lastPreviousTrx=previousTrx[0];
      document.getElementById("staff-mpesa-float").textContent=lastPreviousTrx.float.toLocaleString('en-US',{maximumFractionDigits:0});
      document.getElementById("staff-mpesa-cash").textContent=lastPreviousTrx.cash.toLocaleString('en-US',{maximumFractionDigits:0});
      document.getElementById("staff-mpesa-total-bal").textContent=(lastPreviousTrx.float+lastPreviousTrx.cash).toLocaleString('en-US',{maximumFractionDigits:0});
    } else {
      document.getElementById("staff-mpesa-float").textContent="0";
      document.getElementById("staff-mpesa-cash").textContent="0";
      document.getElementById("staff-mpesa-total-bal").textContent="0";
    }
  }
}

// ── Record M-Pesa Transaction ───────────────────────────────
function recordMpesaTransaction(type){
  // Only allow recording if viewing today
  const todayStr=fmtDateYMD(new Date());
  const viewStr=fmtDateYMD(staffMpesaViewDate);
  if(viewStr!==todayStr){
    toast('You can only record transactions for today');
    return;
  }
  
  const amount=parseFloat(document.getElementById('mpesa-amount-input').value);
  const code=document.getElementById('mpesa-code-input').value.trim();
  
  if(!amount || amount<=0){
    showMpesaStatus('Please enter a valid amount','error');
    return;
  }
  
  // Get starting float/cash for today
  let newFloat=parseFloat(mpesaData.float);
  let newCash=parseFloat(mpesaData.cash);
  
  // Always start from the current ledger balance (includes CEO float/cash adjustments)
  
  if(type==='deposit'){
    newFloat-=amount;
    newCash+=amount;
  } else if(type==='withdraw'){
    newFloat+=amount;
    newCash-=amount;
  }
  
  if(newFloat<0 || newCash<0){
    showMpesaStatus('Insufficient balance for this transaction','error');
    return;
  }
  
  setSyncStatus("Recording...","syncing");
  
  const now=new Date();
  const newTrx={
    employee:currentUser.name,
    type:type,
    amount:amount,
    code:code||null,
    float:newFloat,
    cash:newCash,
    time:Date.now(),
    date:fmtDateYMD(new Date())
  };
  
  db.ref("mpesa_transactions").push().set(newTrx).then(()=>{
    mpesaData.float=newFloat;
    mpesaData.cash=newCash;
    if(!mpesaData.transactions) mpesaData.transactions=[];
    mpesaData.transactions.unshift(newTrx);
    
    db.ref("mpesa_ledger").set({
      float:newFloat,
      cash:newCash,
      transactions:mpesaData.transactions,
      lastUpdated:new Date().toISOString()
    }).then(()=>{
      document.getElementById('mpesa-amount-input').value='';
      document.getElementById('mpesa-code-input').value='';
      renderMpesaStaffDash();
      showMpesaStatus(`${type==='deposit'?'Deposit':'Withdrawal'} recorded! Float: KSh ${fmt(newFloat)} | Cash: KSh ${fmt(newCash)}`,'success');
      setSyncStatus("Synced","synced");
    });
  }).catch(err=>{ 
    showFirebaseError("Save failed: "+err.message); 
    setSyncStatus("Error","error"); 
  });
}

function showMpesaStatus(message,type){
  const statusEl=document.getElementById('mpesa-status-message');
  statusEl.textContent=message;
  statusEl.className='status-message '+type;
  setTimeout(()=>statusEl.className='status-message',4000);
}

let currentMpesaType=null;

// ── Staff dashboard ───────────────────────────────────────────
function renderStaffDash(){
  const todayStr=fmtDateYMD(new Date());
  const mySales=sales.filter(s=>s.employee===currentUser.name && s.date===todayStr);
  let grandTotal=0;
  
  CATS.forEach(cat=>{
    const catSales=mySales.filter(s=>(s.category||"Cyber")===cat);
    const catTotal=catSales.reduce((a,s)=>a+s.total,0);
    grandTotal+=catTotal;
    const logEl=document.getElementById("log-"+cat.toLowerCase());
    logEl.innerHTML=catSales.length
      ? catSales.map(s=>`<tr><td>KSh ${fmt(s.cash)}</td><td>KSh ${fmt(s.till)}</td><td>KSh ${fmt(s.total)}</td><td>${fmtDT(new Date(s.time))}</td></tr>`).join("")
      : `<tr><td colspan="4" class="empty-box">No records yet</td></tr>`;
    const labelMap={Cyber:"cyber",FIFA:"fifa",GTA:"gta"};
    document.getElementById("staff-"+labelMap[cat]+"-total").textContent="KSh "+fmt(catTotal);
  });

  // M-Pesa is separate - don't include in grand total
  renderMpesaStaffDash();

  // Only Cyber cafe total
  document.getElementById("staff-grand-total").textContent="KSh "+fmt(grandTotal);
}

function renderMpesaStaffDash(){
  renderStaffMpesaDashByDate();
}

// ── CEO Main tab switch ───────────────────────────────────────
function switchCEOMainTab(tab,btn){
  document.querySelectorAll(".ceo-main-tab").forEach(b=>b.classList.remove("active"));
  document.querySelectorAll(".ceo-main-panel").forEach(p=>p.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("panel-"+tab).classList.add("active");
}

// ── CEO init ──────────────────────────────────────────────────
function initCEODash(){
  viewDate=new Date(new Date().getFullYear(),new Date().getMonth(),new Date().getDate());
  monthViewDate=new Date();
  const today=fmtDateYMD(new Date());
  const monthVal=today.slice(0,7);
  document.getElementById("date-picker").value=today;
  document.getElementById("month-picker").value=monthVal;
  document.getElementById("exp-date").value=today;
  document.getElementById("exp-month-picker").value=monthVal;
  document.getElementById("profit-month-picker").value=monthVal;
  updateCEODateLabel();
}

function updateCEODateLabel(){
  const todayStr=fmtDateYMD(new Date());
  const viewStr=fmtDateYMD(viewDate);
  let label=fmtDate(viewDate);
  if(viewStr===todayStr) label="📅 Today — "+fmtDate(viewDate);
  document.getElementById("ceo-date-label").textContent=label;
}

// ── Date nav ──────────────────────────────────────────────────
function changeViewDate(){
  const val=document.getElementById("date-picker").value;
  if(!val) return;
  const [y,m,d]=val.split("-");
  viewDate=new Date(parseInt(y),parseInt(m)-1,parseInt(d));
  updateCEODateLabel(); renderCEODash();
}
function goToToday(){
  viewDate=new Date(new Date().getFullYear(),new Date().getMonth(),new Date().getDate());
  document.getElementById("date-picker").value=fmtDateYMD(viewDate);
  updateCEODateLabel(); renderCEODash();
}
function gotoPrevDay(){
  viewDate=new Date(viewDate.getFullYear(),viewDate.getMonth(),viewDate.getDate()-1);
  document.getElementById("date-picker").value=fmtDateYMD(viewDate);
  updateCEODateLabel(); renderCEODash();
}
function goToNextDay(){
  viewDate=new Date(viewDate.getFullYear(),viewDate.getMonth(),viewDate.getDate()+1);
  document.getElementById("date-picker").value=fmtDateYMD(viewDate);
  updateCEODateLabel(); renderCEODash();
}

// ── CEO inner tab ─────────────────────────────────────────────
function switchCEOTab(person,cat,btn){
  const card=btn.closest(".staff-card");
  card.querySelectorAll(".ceo-tab").forEach(b=>b.classList.remove("active"));
  card.querySelectorAll(".ceo-tab-panel").forEach(p=>p.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("ceo-"+person+"-"+cat).classList.add("active");
}

// ── Daily CEO render ──────────────────────────────────────────
function renderCEODash(){
  const dateStr=fmtDateYMD(viewDate);
  const people=["Winnie","TJ"];
  let grand=0;
  const combinedByCat={ Cyber:{cash:0,till:0}, FIFA:{cash:0,till:0}, GTA:{cash:0,till:0} };
  
  people.forEach(person=>{
    const pKey=person.toLowerCase();
    const pSales=sales.filter(s=>s.employee===person && s.date===dateStr);
    const pMpesa=mpesaTransactions.filter(t=>t.employee===person && t.date===dateStr);
    let personTotal=0;
    
    CATS.forEach(cat=>{
      const catSales=pSales.filter(s=>(s.category||"Cyber")===cat);
      const catCash=catSales.reduce((a,s)=>a+s.cash,0);
      const catTill=catSales.reduce((a,s)=>a+s.till,0);
      const catTotal=catSales.reduce((a,s)=>a+s.total,0);
      personTotal+=catTotal;
      combinedByCat[cat].cash+=catCash;
      combinedByCat[cat].till+=catTill;
      document.getElementById("ceo-"+pKey+"-"+cat+"-cash").textContent="KSh "+fmt(catCash);
      document.getElementById("ceo-"+pKey+"-"+cat+"-till").textContent="KSh "+fmt(catTill);
      const logEl=document.getElementById("ceo-"+pKey+"-"+cat+"-log");
      logEl.innerHTML=catSales.length
        ? catSales.map(s=>`<tr><td>KSh ${fmt(s.cash)}</td><td>KSh ${fmt(s.till)}</td><td>KSh ${fmt(s.total)}</td><td>${fmtDT(new Date(s.time))}</td><td><button class="del-btn" onclick="deleteSale('${s.id}')">🗑️</button></td></tr>`).join("")
        : `<tr><td colspan="5" class="empty-box">No records</td></tr>`;
      const catMap={Cyber:"cyber",FIFA:"fifa",GTA:"gta"};
      document.getElementById("ceo-"+pKey+"-"+catMap[cat]+"-t").textContent="KSh "+fmt(catTotal);
    });

    // M-Pesa is SEPARATE - NOT included in grand total
    const mpesaTotal=pMpesa.reduce((a,t)=>a+t.amount,0);
    const mpesaLogEl=document.getElementById("ceo-"+pKey+"-MPesa-log");
    mpesaLogEl.innerHTML=pMpesa.length
      ? pMpesa.map(t=>`<tr><td><span class="type-badge type-${t.type}">${t.type==="deposit"?"DEPOSIT":"WITHDRAWAL"}</span></td><td>KSh ${fmt(t.amount)}</td><td>KSh ${fmt(t.float)}</td><td>${fmtDT(new Date(t.time))}</td><td><button class="del-btn" onclick="deleteSale('${t.id}')">🗑️</button></td></tr>`).join("")
      : `<tr><td colspan="5" class="empty-box">No records</td></tr>`;
    document.getElementById("ceo-"+pKey+"-MPesa-total").textContent="KSh "+fmt(mpesaTotal);

    // Grand total is ONLY Cyber, FIFA, GTA - NOT M-Pesa
    document.getElementById("ceo-"+pKey+"-grand").textContent="KSh "+fmt(personTotal);
    grand+=personTotal;
    document.getElementById(pKey+"-comment").innerHTML=getComment(personTotal);
    const comm=getCommission(personTotal);
    const commEl=document.getElementById("ceo-"+pKey+"-commission");
    commEl.className=comm.amount>0?"commission-row earned":"commission-row not-earned";
    commEl.textContent=comm.amount>0?"💰 "+comm.label:comm.label;
    
    const monthPrefix=dateStr.slice(0,7);
    const allSales=sales.filter(s=>s.employee===person && s.date>=monthPrefix+"-01" && s.date<=dateStr);
    const byDay={};
    allSales.forEach(s=>{ byDay[s.date]=(byDay[s.date]||0)+s.total; });
    let cumComm=0;
    const breakdown=[];
    Object.keys(byDay).sort().forEach(d=>{
      const dc=getCommission(byDay[d]).amount;
      cumComm+=dc;
      if(dc>0) breakdown.push({date:d,dayTotal:byDay[d],comm:dc});
    });
    const cumEl=document.getElementById("ceo-"+pKey+"-cumulative");
    if(cumComm>0){
      const rows=breakdown.map(b=>`<div class="comm-day-row"><span>${b.date}</span><span style="color:#6b7280;">KSh ${fmt(b.dayTotal)}</span><span style="color:#16a34a;font-weight:700;">+KSh ${b.comm}</span></div>`).join("");
      cumEl.className="cumulative-comm has-comm";
      cumEl.innerHTML=`<div class="comm-title">📋 Cumulative Commission</div>${rows}<div class="comm-total-row"><span>Total Owed</span><span class="comm-total-val">KSh ${fmt(cumComm)}</span></div>`;
    } else {
      cumEl.className="cumulative-comm";
      cumEl.innerHTML=`<div style="padding:8px 10px;font-size:11px;color:#9ca3af;text-align:center;">No commission yet</div>`;
    }
  });
  document.getElementById("grand-total").textContent=fmt(grand);
}

// ── M-Pesa Dashboard ──────────────────────────────────────────
function updateMpesaDashboard(){
  document.getElementById("ceo-mpesa-float").textContent=fmt(mpesaData.float);
  document.getElementById("ceo-mpesa-cash").textContent=fmt(mpesaData.cash);
  document.getElementById("ceo-mpesa-total").textContent=fmt(mpesaData.float+mpesaData.cash);
}

function adjustMpesaFloat(){
  const action=document.getElementById("float-action").value;
  const amount=parseFloat(document.getElementById("float-amount").value)||0;
  if(amount<=0){ toast("Enter an amount"); return; }
  
  let newFloat=mpesaData.float;
  if(action==="add") newFloat+=amount;
  else newFloat-=amount;
  
  if(newFloat<0){ toast("Float cannot be negative"); return; }
  
  setSyncStatus("Updating...","syncing");
  mpesaData.float=newFloat;
  
  db.ref("mpesa_ledger").set({
    float: newFloat,
    cash: mpesaData.cash,
    transactions: mpesaData.transactions,
    lastUpdated: new Date().toISOString()
  }).then(()=>{
    const now=new Date();
    const timeStr=now.toLocaleString('en-KE',{month:'short',day:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit'});
    const msg=`✓ ${currentUser.name} ${action==="add"?"added":"removed"} KSh ${fmt(amount)} float at ${timeStr}. New Float: KSh ${fmt(newFloat)} | Cash: KSh ${fmt(mpesaData.cash)}`;
    toast(msg);
    document.getElementById("float-amount").value="";
    updateMpesaDashboard();
    setSyncStatus("Synced","synced");
  }).catch(()=>{ showFirebaseError("Update failed"); setSyncStatus("Error","error"); });
}

function adjustMpesaCash(){
  const action=document.getElementById("cash-action").value;
  const amount=parseFloat(document.getElementById("cash-amount").value)||0;
  if(amount<=0){ toast("Enter an amount"); return; }
  
  let newCash=mpesaData.cash;
  if(action==="add") newCash+=amount;
  else newCash-=amount;
  
  if(newCash<0){ toast("Cash cannot be negative"); return; }
  
  setSyncStatus("Updating...","syncing");
  mpesaData.cash=newCash;
  
  db.ref("mpesa_ledger").set({
    float: mpesaData.float,
    cash: newCash,
    transactions: mpesaData.transactions,
    lastUpdated: new Date().toISOString()
  }).then(()=>{
    toast("Cash "+(action==="add"?"increased":"decreased")+"!");
    document.getElementById("cash-amount").value="";
    updateMpesaDashboard();
    setSyncStatus("Synced","synced");
  }).catch(()=>{ showFirebaseError("Update failed"); setSyncStatus("Error","error"); });
}

// ── M-Pesa History ──────────────────────────────────────────────
// ── CEO M-Pesa Transaction Management ─────────────────────
function addMpesaTransaction(){
  const type=document.getElementById('add-trx-type').value;
  const amount=parseFloat(document.getElementById('add-trx-amount').value);
  const staff=document.getElementById('add-trx-staff').value;
  const code=document.getElementById('add-trx-code').value.trim();
  
  if(!amount || amount<=0){
    toast('Please enter a valid amount');
    return;
  }
  
  // Get starting float/cash for today
  const todayStr=fmtDateYMD(new Date());
  let newFloat=parseFloat(mpesaData.float);
  let newCash=parseFloat(mpesaData.cash);
  
  // Always start from the current ledger balance (includes CEO float/cash adjustments)
  
  if(type==='deposit'){
    newFloat-=amount;
    newCash+=amount;
  } else if(type==='withdraw'){
    newFloat+=amount;
    newCash-=amount;
  }
  
  if(newFloat<0 || newCash<0){
    toast('Insufficient balance for this transaction');
    return;
  }
  
  setSyncStatus("Adding...","syncing");
  
  const newTrx={
    employee:staff,
    type:type,
    amount:amount,
    code:code||null,
    float:newFloat,
    cash:newCash,
    time:Date.now(),
    date:fmtDateYMD(new Date())
  };
  
  db.ref("mpesa_transactions").push().set(newTrx).then(()=>{
    mpesaData.float=newFloat;
    mpesaData.cash=newCash;
    if(!mpesaData.transactions) mpesaData.transactions=[];
    mpesaData.transactions.unshift(newTrx);
    
    db.ref("mpesa_ledger").set({
      float:newFloat,
      cash:newCash,
      transactions:mpesaData.transactions,
      lastUpdated:new Date().toISOString()
    }).then(()=>{
      document.getElementById('add-trx-amount').value='';
      document.getElementById('add-trx-code').value='';
      loadHistory('today');
      updateMpesaDashboard();
      toast(`Transaction added! New Float: KSh ${fmt(newFloat)} | Cash: KSh ${fmt(newCash)}`);
      setSyncStatus("Synced","synced");
    });
  }).catch(err=>{ 
    showFirebaseError("Save failed"); 
    setSyncStatus("Error","error"); 
  });
}

function editMpesaTransaction(trxId){
  const trx=mpesaTransactions.find(t=>t.id===trxId);
  if(!trx){
    toast('Transaction not found');
    return;
  }
  
  const newFloat=prompt('Enter new Float amount:',trx.float);
  if(newFloat===null) return;
  
  const newCash=prompt('Enter new Cash amount:',trx.cash);
  if(newCash===null) return;
  
  const floatVal=parseFloat(newFloat);
  const cashVal=parseFloat(newCash);
  
  if(isNaN(floatVal) || isNaN(cashVal) || floatVal<0 || cashVal<0){
    toast('Invalid amounts');
    return;
  }
  
  setSyncStatus("Updating...","syncing");
  
  const updatedTrx={...trx, float:floatVal, cash:cashVal};
  
  db.ref("mpesa_transactions").child(trxId).update({float:floatVal, cash:cashVal}).then(()=>{
    // Find and update in local array
    const idx=mpesaTransactions.findIndex(t=>t.id===trxId);
    if(idx>=0){
      mpesaTransactions[idx]={...mpesaTransactions[idx], float:floatVal, cash:cashVal};
    }
    
    // Update ledger with latest balances
    const latest=mpesaTransactions[mpesaTransactions.length-1];
    mpesaData.float=latest.float;
    mpesaData.cash=latest.cash;
    
    db.ref("mpesa_ledger").update({
      float:mpesaData.float,
      cash:mpesaData.cash,
      lastUpdated:new Date().toISOString()
    });
    
    loadHistory('today');
    updateMpesaDashboard();
    toast('Transaction updated!');
    setSyncStatus("Synced","synced");
  }).catch(()=>{ 
    showFirebaseError("Update failed"); 
    setSyncStatus("Error","error"); 
  });
}

function deleteMpesaTransaction(trxId){
  if(!confirm('Delete this transaction? Float and Cash will be recalculated.')) return;
  
  setSyncStatus("Deleting...","syncing");
  
  db.ref("mpesa_transactions").child(trxId).remove().then(()=>{
    // Remove from local array
    const idx=mpesaTransactions.findIndex(t=>t.id===trxId);
    if(idx>=0){
      mpesaTransactions.splice(idx,1);
    }
    
    // Recalculate balances from all transactions
    let float=5, cash=10000;
    mpesaTransactions.forEach(t=>{
      if(t.type==='deposit'){
        float-=t.amount;
        cash+=t.amount;
      } else if(t.type==='withdraw'){
        float+=t.amount;
        cash-=t.amount;
      }
    });
    
    mpesaData.float=float;
    mpesaData.cash=cash;
    
    db.ref("mpesa_ledger").set({
      float:float,
      cash:cash,
      transactions:mpesaTransactions,
      lastUpdated:new Date().toISOString()
    });
    
    loadHistory('today');
    updateMpesaDashboard();
    toast('Transaction deleted and balances recalculated!');
    setSyncStatus("Synced","synced");
  }).catch(()=>{ 
    showFirebaseError("Delete failed"); 
    setSyncStatus("Error","error"); 
  });
}

function loadHistory(range){
  const today=new Date();
  let startDate;
  
  if(range==="custom"){
    const customDateVal=document.getElementById("history-custom-date").value;
    if(!customDateVal){ toast("Select a date"); return; }
    startDate=new Date(customDateVal);
    document.getElementById("custom-date-picker").style.display="none";
  } else {
    const daysMap={today:0, yesterday:1, week:7, month:30};
    startDate=new Date(today);
    startDate.setDate(startDate.getDate()-daysMap[range]);
    if(range==="custom") document.getElementById("custom-date-picker").style.display="block";
  }
  
  const startStr=fmtDateYMD(startDate);
  const endStr=fmtDateYMD(today);
  const filtered=mpesaTransactions.filter(t=>t.date>=startStr && t.date<=endStr).sort((a,b)=>b.time-a.time);
  
  if(!filtered.length){
    document.getElementById("history-table-body").innerHTML=`<tr><td colspan="9" class="empty-box">No transactions in this range</td></tr>`;
    return;
  }
  
  let html=filtered.map((t,i)=>{
    const d=new Date(t.time);
    const dateTime=d.toLocaleString('en-KE',{month:'short',day:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
    return `<tr>
      <td>${i+1}</td>
      <td>${dateTime}</td>
      <td>${esc(t.employee)}</td>
      <td><span class="type-badge type-${t.type}">${t.type==="deposit"?"DEPOSIT":"WITHDRAWAL"}</span></td>
      <td>${t.code||"-"}</td>
      <td>KSh ${fmt(t.amount)}</td>
      <td>KSh ${fmt(t.float)}</td>
      <td>KSh ${fmt(t.cash)}</td>
      <td style="text-align:center;"><button class="del-btn" onclick="editMpesaTransaction('${t.id}')">✏️</button> <button class="del-btn" onclick="deleteMpesaTransaction('${t.id}')">🗑️</button></td>
    </tr>`;
  }).join("");
  
  document.getElementById("history-table-body").innerHTML=html;
}

// Styles for type badges in history table
const style=document.createElement("style");
style.innerHTML=`.type-deposit{background:#e8f5e9;color:#2e7d32;}.type-withdraw{background:#e3f2fd;color:#1565c0;}`;
document.head.appendChild(style);

// ── Monthly Sales render ──────────────────────────────────────
function changeMonthView(){
  const val=document.getElementById("month-picker").value;
  if(!val) return;
  const [y,m]=val.split("-");
  monthViewDate=new Date(parseInt(y),parseInt(m)-1,1);
  renderMonthlyDash();
}

function renderMonthlyDash(){
  const year=monthViewDate.getFullYear();
  const month=monthViewDate.getMonth();
  const daysInMonth=new Date(year,month+1,0).getDate();
  const people=["Winnie","TJ"];

  people.forEach(person=>{
    const pKey=person.toLowerCase();
    const byDate={};
    sales.filter(s=>s.employee===person).forEach(s=>{
      const parts=s.date.split("-");
      const sy=parseInt(parts[0]),sm=parseInt(parts[1]);
      if(sy===year && sm===month+1){
        if(!byDate[s.date]) byDate[s.date]={cash:0,till:0,total:0,mpesa:0};
        byDate[s.date].cash+=s.cash;
        byDate[s.date].till+=s.till;
        byDate[s.date].total+=s.total;
      }
    });
    mpesaTransactions.filter(t=>t.employee===person).forEach(t=>{
      const parts=t.date.split("-");
      const sy=parseInt(parts[0]),sm=parseInt(parts[1]);
      if(sy===year && sm===month+1){
        if(!byDate[t.date]) byDate[t.date]={cash:0,till:0,total:0,mpesa:0};
        byDate[t.date].mpesa+=t.amount;
        byDate[t.date].total+=t.amount;
      }
    });

    let html="";
    let totalCash=0,totalTill=0,totalMpesa=0,totalAmount=0;
    let hasData=false;

    for(let d=1;d<=daysInMonth;d++){
      const dateStr=year+"-"+String(month+1).padStart(2,"0")+"-"+String(d).padStart(2,"0");
      const data=byDate[dateStr];
      if(data){
        hasData=true;
        html+=`<tr>
          <td>${String(d).padStart(2,"0")}</td>
          <td>KSh ${fmt(data.cash)}</td>
          <td>KSh ${fmt(data.till)}</td>
          <td>KSh ${fmt(data.mpesa)}</td>
          <td>KSh ${fmt(data.total)}</td>
        </tr>`;
        totalCash+=data.cash;
        totalTill+=data.till;
        totalMpesa+=data.mpesa;
        totalAmount+=data.total;
      }
    }

    if(!hasData){
      html=`<tr class="no-data"><td colspan="5">No sales this month</td></tr>`;
    }

    html+=`<tr class="total-row">
      <td>TOTAL</td>
      <td>KSh ${fmt(totalCash)}</td>
      <td>KSh ${fmt(totalTill)}</td>
      <td>KSh ${fmt(totalMpesa)}</td>
      <td>KSh ${fmt(totalAmount)}</td>
    </tr>`;

    document.getElementById(pKey+"-monthly-table").innerHTML=html;
  });

  // Combined
  const allByDate={};
  sales.forEach(s=>{
    const parts=s.date.split("-");
    const sy=parseInt(parts[0]),sm=parseInt(parts[1]);
    if(sy===year && sm===month+1){
      if(!allByDate[s.date]) allByDate[s.date]={cash:0,till:0,total:0,mpesa:0};
      allByDate[s.date].cash+=s.cash;
      allByDate[s.date].till+=s.till;
      allByDate[s.date].total+=s.total;
    }
  });
  mpesaTransactions.forEach(t=>{
    const parts=t.date.split("-");
    const sy=parseInt(parts[0]),sm=parseInt(parts[1]);
    if(sy===year && sm===month+1){
      if(!allByDate[t.date]) allByDate[t.date]={cash:0,till:0,total:0,mpesa:0};
      allByDate[t.date].mpesa+=t.amount;
      allByDate[t.date].total+=t.amount;
    }
  });
  let html="";
  let totalCash=0,totalTill=0,totalMpesa=0,totalAmount=0;
  let hasData=false;
  for(let d=1;d<=daysInMonth;d++){
    const dateStr=year+"-"+String(month+1).padStart(2,"0")+"-"+String(d).padStart(2,"0");
    const data=allByDate[dateStr];
    if(data){
      hasData=true;
      html+=`<tr>
        <td>${String(d).padStart(2,"0")}</td>
        <td>KSh ${fmt(data.cash)}</td>
        <td>KSh ${fmt(data.till)}</td>
        <td>KSh ${fmt(data.mpesa)}</td>
        <td>KSh ${fmt(data.total)}</td>
      </tr>`;
      totalCash+=data.cash;
      totalTill+=data.till;
      totalMpesa+=data.mpesa;
      totalAmount+=data.total;
    }
  }
  if(!hasData) html=`<tr class="no-data"><td colspan="5">No sales this month</td></tr>`;
  html+=`<tr class="total-row">
    <td>TOTAL</td>
    <td>KSh ${fmt(totalCash)}</td>
    <td>KSh ${fmt(totalTill)}</td>
    <td>KSh ${fmt(totalMpesa)}</td>
    <td>KSh ${fmt(totalAmount)}</td>
  </tr>`;
  document.getElementById("combined-monthly-table").innerHTML=html;
}

// ── Expenses ──────────────────────────────────────────────────
function recordExpense(){
  const date=document.getElementById("exp-date").value;
  const desc=document.getElementById("exp-desc").value.trim();
  const amount=parseFloat(document.getElementById("exp-amount").value)||0;
  if(!date){ toast("Select a date"); return; }
  if(!desc){ toast("Enter a description"); return; }
  if(amount<=0){ toast("Enter an amount"); return; }
  setSyncStatus("Saving...","syncing");
  const exp={date,description:desc,amount,recordedAt:Date.now()};
  db.ref("cyber_expenses").push().set(exp).then(()=>{
    toast("Expense recorded!");
    document.getElementById("exp-desc").value="";
    document.getElementById("exp-amount").value="";
    setSyncStatus("Synced","synced");
  }).catch(()=>{ showFirebaseError("Save failed"); setSyncStatus("Error","error"); });
}

function renderExpensesTable(){
  const val=document.getElementById("exp-month-picker").value;
  if(!val) return;
  const [y,m]=val.split("-");
  const year=parseInt(y), month=parseInt(m);

  const monthExp=expenses.filter(e=>{
    const parts=e.date.split("-");
    return parseInt(parts[0])===year && parseInt(parts[1])===month;
  }).sort((a,b)=>a.date.localeCompare(b.date));

  if(!monthExp.length){
    document.getElementById("expenses-table-body").innerHTML=`<tr><td colspan="4" class="empty-box">No expenses this month</td></tr>`;
    return;
  }

  let total=0;
  let html=monthExp.map(e=>{
    total+=e.amount;
    return `<tr>
      <td>${e.date}</td>
      <td>${esc(e.description)}</td>
      <td>KSh ${fmt(e.amount)}</td>
      <td><button class="del-btn" onclick="deleteExpense('${e.id}')">🗑️</button></td>
    </tr>`;
  }).join("");

  html+=`<tr class="exp-total-row">
    <td colspan="2">TOTAL EXPENSES</td>
    <td>KSh ${fmt(total)}</td>
    <td></td>
  </tr>`;

  document.getElementById("expenses-table-body").innerHTML=html;
}

function deleteExpense(id){
  if(!confirm("Delete this expense?")) return;
  setSyncStatus("Deleting...","syncing");
  db.ref("cyber_expenses").child(id).remove().then(()=>{
    toast("Deleted"); setSyncStatus("Synced","synced");
  }).catch(()=>{ showFirebaseError("Delete failed"); setSyncStatus("Error","error"); });
}

// ── Profit ────────────────────────────────────────────────────
function renderProfitDash(){
  const val=document.getElementById("profit-month-picker").value;
  if(!val) return;
  const [y,m]=val.split("-");
  const year=parseInt(y), month=parseInt(m);
  const daysInMonth=new Date(year,month,0).getDate();

  const salesByDate={};
  sales.forEach(s=>{
    const parts=s.date.split("-");
    if(parseInt(parts[0])===year && parseInt(parts[1])===month){
      salesByDate[s.date]=(salesByDate[s.date]||0)+s.total;
    }
  });

  const expByDate={};
  expenses.forEach(e=>{
    const parts=e.date.split("-");
    if(parseInt(parts[0])===year && parseInt(parts[1])===month){
      expByDate[e.date]=(expByDate[e.date]||0)+e.amount;
    }
  });

  let totalSales=0,totalExp=0;
  Object.values(salesByDate).forEach(v=>totalSales+=v);
  Object.values(expByDate).forEach(v=>totalExp+=v);
  const net=totalSales-totalExp;

  document.getElementById("profit-sales-val").textContent="KSh "+fmt(totalSales);
  document.getElementById("profit-exp-val").textContent="KSh "+fmt(totalExp);

  const netEl=document.getElementById("profit-net-val");
  const card=document.getElementById("profit-card");
  const lbl=document.getElementById("profit-card-label");
  netEl.textContent=(net<0?"-":"")+"KSh "+fmt(Math.abs(net));
  if(net>0){
    card.className="profit-card profit positive";
    netEl.className="pc-val pos";
    lbl.textContent="Net Profit";
  } else if(net<0){
    card.className="profit-card profit negative";
    netEl.className="pc-val neg";
    lbl.textContent="Net Loss";
  } else {
    card.className="profit-card profit zero";
    netEl.className="pc-val zer";
    lbl.textContent="Break Even";
  }

  const allDates=new Set([...Object.keys(salesByDate),...Object.keys(expByDate)]);
  const sortedDates=[...allDates].sort();

  if(!sortedDates.length){
    document.getElementById("profit-daily-body").innerHTML=`<tr><td colspan="4" class="empty-box">No data this month</td></tr>`;
    return;
  }

  let html=sortedDates.map(d=>{
    const s=salesByDate[d]||0;
    const e=expByDate[d]||0;
    const n=s-e;
    const netClass=n>=0?"pos":"neg";
    const day=parseInt(d.split("-")[2]);
    return `<tr>
      <td>${String(day).padStart(2,"0")}</td>
      <td>KSh ${fmt(s)}</td>
      <td>KSh ${fmt(e)}</td>
      <td class="${netClass}">${n<0?"-":""}KSh ${fmt(Math.abs(n))}</td>
    </tr>`;
  }).join("");

  const netClass=net>=0?"pos":"neg";
  html+=`<tr style="background:#111;color:#fff;font-weight:700;">
    <td>TOTAL</td>
    <td>KSh ${fmt(totalSales)}</td>
    <td>KSh ${fmt(totalExp)}</td>
    <td class="${netClass}">${net<0?"-":""}KSh ${fmt(Math.abs(net))}</td>
  </tr>`;

  document.getElementById("profit-daily-body").innerHTML=html;
}

// ── Delete sale ───────────────────────────────────────────────
function deleteSale(saleId){
  if(!confirm("Delete?")) return;
  setSyncStatus("Deleting...","syncing");
  db.ref("cyber_sales").child(saleId).remove().catch(()=>{
    db.ref("mpesa_transactions").child(saleId).remove().then(()=>{
      toast("Deleted"); setSyncStatus("Synced","synced");
    }).catch(()=>{ showFirebaseError("Delete failed"); setSyncStatus("Error","error"); });
  });
}

initFirebase();
watchAuth();
