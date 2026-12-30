// ============================================================
// FIREBASE CONFIG
// ============================================================
const firebaseConfig = {
  apiKey: "AIzaSyCyvdFCewvjweOVpVgN3rLJaysLKHDGAes",
  authDomain: "ultimate-flame-gas-centr-65cc3.firebaseapp.com",
  databaseURL: "https://ultimate-flame-gas-centr-65cc3-default-rtdb.firebaseio.com",
  projectId: "ultimate-flame-gas-centr-65cc3",
  storageBucket: "ultimate-flame-gas-centr-65cc3.appspot.com",
  messagingSenderId: "1027793228898",
  appId: "1:1027793228898:web:381b830537c93703e96d3b",
  measurementId: "G-BLMZYRWQVJ"
};

// ── STAFF & PRODUCTS ──────────────────────────────────────────
const CYLINDERS = [
  { id:"mgas-6kg", name:"Men-Gas 6kg" },
  { id:"mgas-13kg", name:"Men-Gas 13kg" },
  { id:"pgas-6kg", name:"Power-Gas 6kg" },
  { id:"nogas-6kg", name:"National Oil-Gas 6kg" },
  { id:"tgas-6kg", name:"Total-Gas 6kg" },
  { id:"kgas-6kg", name:"K-Gas 6kg" },
  { id:"progas-6kg", name:"Pro Gas 6kg" },
  { id:"hashgas-6kg", name:"Harsh Gas 6kg" },
  { id:"rahagas-6kg", name:"Raha Gas 6kg" },
  { id:"hgas-6kg", name:"H-Gas 6kg" },
  { id:"ggas-6kg", name:"G-Gas 6kg" },
  { id:"mwangagas-6kg", name:"Mwanga Gas 6kg" },
  { id:"homegas-6kg", name:"Home Gas 6kg" },
  { id:"rubisgas-6kg", name:"Rubis Gas 6kg" },
  { id:"afri-gas-6kg", name:"Afri-Gas 6kg" },
  { id:"oilibya-gas-6kg", name:"Oilibya Gas 6kg" },
  { id:"topgas-6kg", name:"Top Gas 6kg" },
  { id:"seagas-6kg", name:"Sea Gas 6kg" },
  { id:"nurugas-6kg", name:"Nuru Gas 6kg" },
  { id:"egas-6kg", name:"E-Gas 6kg" },
  { id:"olagas-6kg", name:"Ola Gas 6kg" },
  { id:"f-gas-6kg", name:"F-Gas 6kg" },
  { id:"hassgas-6kg", name:"Hass Gas 6kg" },
  { id:"othergas-6kg", name:"Other Gas 6kg" },
  { id:"tosha-6kg", name:"Tosha Gas 6kg" },
  { id:"lakegas-6kg", name:"Lake Gas 6kg" },
  { id:"burner120", name:"Burner 120" },
  { id:"burner500", name:"Burner 500" },
  { id:"grill", name:"Grill" },
];

const CYL_PRICES = {
  "mgas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "mgas-13kg": { "Outrights":6000, "Full Set":7500, "Refill":3500 },
  "pgas-6kg": { "Outrights":3500, "Full Set":5000, "Refill":1350 },
  "nogas-6kg": { "Outrights":3500, "Full Set":4500, "Refill":1400 },
  "tgas-6kg": { "Outrights":4000, "Full Set":5000, "Refill":1450 },
  "kgas-6kg": { "Outrights":4000, "Full Set":5000, "Refill":1450 },
  "progas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1400 },
  "hashgas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "rahagas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "hgas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1400 },
  "ggas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "mwangagas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "homegas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "rubisgas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "afri-gas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "egas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "olagas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "oilibya-gas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "topgas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "seagas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "nurugas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "hassgas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "f-gas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "tosha-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "othergas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "lakegas-6kg": { "Outrights":3500, "Full Set":4000, "Refill":1350 },
  "burner120": { "Sale":250 },
  "burner500": { "Sale":500 },
  "grill": { "Sale":300 },
};

const START_FILLED = {
  "mgas-6kg":5,"mgas-13kg":0,"pgas-6kg":5,"nogas-6kg":5,"tgas-6kg":5,"kgas-6kg":5,
  "progas-6kg":5,"hashgas-6kg":5,"hashgas-13kg":5,"hgas-6kg":5,"ggas-6kg":5,
  "rahagas-6kg":0,"afri-gas-6kg":0,"egas-6kg":0,"oilibya-gas-6kg":0,"olagas-6kg":0,"topgas-6kg":0,"seagas-6kg":0,"nurugas-6kg":0,"f-gas-6kg":0,"hassgas-6kg":0,"othergas-6kg":0,
};
const START_EMPTY = {
  "mgas-6kg":7,"mgas-13kg":1,"pgas-6kg":0,"nogas-6kg":0,"tgas-6kg":0,"kgas-6kg":0,
  "progas-6kg":0,"hashgas-6kg":0,"hashgas-13kg":0,"hgas-6kg":0,"ggas-6kg":0,
  "rahagas-6kg":1,"afri-gas-6kg":1,"egas-6kg":1,"oilibya-gas-6kg":1,"olagas-6kg":1,"topgas-6kg":1,"seagas-6kg":1,"nurugas-6kg":1,"f-gas-6kg":1,"hassgas-6kg":1,"othergas-6kg":1,
};
const START_BURNERS = 4;      // Burner 120
const START_BURNER_500 = 0;   // Burner 500
const START_GRILLS = 4;

// ============================================================
// GLOBAL STATE
// ============================================================
let db;
let currentUser = null;
let currentTab = "Refill";
let selectedCyl = null;
let qty = 1;
let viewDate = new Date();
const sales = [];

const expenses = [];
let monthViewDate = new Date();
let expenseMonthViewDate = new Date();

// Cost prices — what the CEO paid at factory, by sale type
let costPrices = {};  // loaded from the database, CEO only

// ============================================================
// BURNER / ACCESSORY HELPERS
// ============================================================
const ACCESSORY_IDS = ["burner120", "burner500", "grill"];

function isAccessory(id){
  return ACCESSORY_IDS.includes(id);
}

// Firebase inventory key for each accessory
function accessoryKey(id){
  if(id === "burner120") return "burners";
  if(id === "burner500") return "burners500";
  return "grills";
}

// Accessories are always sold as "Sale"; gas cylinders use the active tab
function saleTypeFor(id){
  return isAccessory(id) ? "Sale" : currentTab;
}

function readInventory(cb){
  db.ref("inventory").once("value", s => cb(s.val() || {}));
}

// ============================================================
// INITIALIZE FIREBASE
// ============================================================
function initFirebase() {
  try {
    if (typeof firebase === 'undefined') {
      showFirebaseError("Firebase SDK not loaded. Please refresh the page.");
      setSyncStatus("Offline", "error");
      return;
    }
    if (firebase.apps.length === 0) {
      firebase.initializeApp(firebaseConfig);
    }
    db = firebase.database();
    console.log("✅ Firebase initialized successfully");
    setSyncStatus("Connected", "synced");
  } catch (err) {
    console.error("Firebase initialization error:", err);
    showFirebaseError("Firebase init failed: " + err.message);
    setSyncStatus("Offline", "error");
  }
}

// ============================================================
// HELPERS
// ============================================================
function fmt(n){
  return "KSh " + Number(n).toLocaleString("en-KE");
}

function initials(n){
  return n.split(" ").map(w => w[0]).join("").toUpperCase().slice(0,2);
}

function fmtDate(d) {
  return d.toLocaleDateString("en-KE",{weekday:"short",day:"2-digit",month:"short",year:"numeric"});
}

function fmtDT(d) {
  return d.toLocaleDateString("en-KE",{day:"2-digit",month:"short",year:"numeric"})+" "+d.toLocaleTimeString("en-KE",{hour:"2-digit",minute:"2-digit"});
}

function fmtDateYMD(d) {
  return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
}

function fmtMonthYM(d){
  return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");
}

function getMonthName(d){
  return d.toLocaleDateString("en-KE",{month:"long",year:"numeric"});
}

function toast(msg){
  const t = document.getElementById("toast");
  if(!t) return;
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}

function sc(s){
  return s>2?"s-ok":s>0?"s-low":"s-out";
}

function sl(s){
  return s>0?s+" left":"Out of stock";
}

function setSyncStatus(label, status){
  const el = document.getElementById("sync-status");
  el.textContent = (status==="syncing"?"🔄 ":"")+label;
  el.className = "sync-status "+status;
}

function showFirebaseError(msg){
  const el = document.getElementById("firebase-err");
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(()=>el.classList.remove("show"), 5000);
}

// ============================================================
// COST PRICE BY TYPE (used by all profit calculations)
// ============================================================
function getCostPrice(cylId, saleType){
  const costs = costPrices[cylId];
  if(!costs) return 0;
  if(saleType === "Outrights") return costs["Outrights"] || 0;
  if(saleType === "Full Set") return costs["Full Set"] || 0;
  if(saleType === "Sale") return costs["Sale"] || 0;
  return costs["Refill"] || 0;
}

// ============================================================
// LOGIN (Firebase Authentication)
// ============================================================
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
      currentUser = profile;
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

function launchApp(){
  document.getElementById("login-screen").classList.remove("active");
  document.getElementById("app-screen").classList.add("active");

  document.getElementById("av-initials").textContent = initials(currentUser.name);
  document.getElementById("bar-name").textContent = currentUser.name;
  document.getElementById("bar-role").textContent = currentUser.role;
  document.getElementById("bar-date").textContent = fmtDate(new Date());

  const own = currentUser.role === "CEO";
  document.getElementById("emp-tabs").style.display = own ? "none" : "flex";
  document.getElementById("employee-section").style.display = own ? "none" : "block";
  document.getElementById("CEO-section").style.display = own ? "block" : "none";

  // one pending-debts list, shown at the top of whichever view is logged in
  const debtsEl = document.getElementById("debts-list");
  document.getElementById(own ? "CEO-section" : "employee-section").prepend(debtsEl);
  payingId = null;

  loadDataFromFirebase();

  if(!own) {
    setTab("Refill", document.querySelector(".stab"));
  } else {
    initCEODash();
  }
}

// ============================================================
// LOAD DATA FROM FIREBASE
// ============================================================
function loadDataFromFirebase(){
  setSyncStatus("Loading...", "syncing");

  db.ref("sales").on("value", snapshot => {
    sales.length = 0;
    const data = snapshot.val();
    if(data){
      Object.entries(data).forEach(([id, sale]) => {
        sales.push({ ...sale, id });
      });
    }

    if(currentUser.role === "CEO"){
      renderCEODash();
    } else {
      renderLog();
    }

    setSyncStatus("Synced", "synced");
  }, err => {
    console.error(err);
    showFirebaseError("Failed to load: " + err.message);
  });

  db.ref("debts").on("value", snapshot => {
    debts = Object.entries(snapshot.val() || {}).map(([id, d]) => ({ ...d, id }));
    renderDebts();
  }, err => showFirebaseError("Failed to load debts: " + err.message));

  // Inventory listener: keep product grid, CEO banner and stock grid live
  db.ref("inventory").on("value", () => {
    if(currentUser.role === "CEO"){
      renderInvBanner();
      buildStockGrid();
      renderInventoryTotals();
      renderCostPricesSection();
    }
    buildProductGrid();
  });

  if(currentUser.role === "CEO"){
    seedInventory();
    watchRequests();
    db.ref("costPrices").on("value", snapshot => {
      costPrices = snapshot.val() || {};
      renderCEODash();
    });
    db.ref("expenses").on("value", snapshot => {
      expenses.length = 0;
      const data = snapshot.val();
      if(data){
        Object.entries(data).forEach(([id, exp]) => {
          expenses.push({ ...exp, id });
        });
      }
      renderExpensesProfit();
    });
  }
}

// ============================================================
// EMPLOYEE: TABS & PRODUCTS
// ============================================================
function setTab(tab, el){
  currentTab = tab;
  selectedCyl = null;
  qty = 1;
  document.querySelectorAll(".stab").forEach(b=>b.classList.remove("active"));
  el.classList.add("active");
  const dropdown = document.getElementById("tab-dropdown");
  if(dropdown) dropdown.value = "";
  document.getElementById("grid-label").textContent = "Select cylinder — "+tab;
  document.getElementById("sale-panel").style.display = "none";
  renderDeductHint();
  buildProductGrid();
}

function setTabFromDropdown(tab){
  if(!tab) return;
  const buttons = document.querySelectorAll(".stab");
  let matchingButton = null;
  buttons.forEach(b => {
    if(b.textContent.includes(tab)){
      matchingButton = b;
    }
  });
  if(matchingButton){
    setTab(tab, matchingButton);
  }
}

function renderDeductHint(){
  const hints={
    "Outrights":"📦 <strong>Outright</strong>: gas + cylinder — deducts <strong>1 filled cylinder</strong>.",
    "Full Set":"📦 <strong>Full Set</strong>: gas + cylinder + burner + grill — deducts <strong>1 cylinder + 1 burner + 1 grill</strong>.",
    "Refill":"🔄 <strong>Refill</strong>: customer brings empty, you keep it — deducts <strong>1 filled</strong>, adds <strong>1 empty</strong>."
  };
  document.getElementById("deduct-hint").innerHTML = `<div class="deduct-hint">${hints[currentTab]}</div>`;
}

function buildProductGrid(){
  readInventory(inv => {
    const filled = inv.filled || {};
    const empty = inv.empty || {};
    const grid = document.getElementById("prod-grid");

    grid.innerHTML = CYLINDERS.map(c => {
      let max, pr, inventoryDisplay;

      if(isAccessory(c.id)){
        const stock = inv[accessoryKey(c.id)] || 0;
        max = stock;
        pr = CYL_PRICES[c.id]["Sale"];
        inventoryDisplay = `<div style="font-size:10px;color:#6b7280;margin-top:4px;font-weight:600;">${stock} Units</div>`;
      } else {
        const filledCount = filled[c.id] || 0;
        const emptyCount = empty[c.id] || 0;
        max = filledCount;
        if(currentTab === "Full Set"){
          max = Math.min(max, inv.burners || 0, inv.grills || 0);
        }
        pr = CYL_PRICES[c.id][currentTab];
        inventoryDisplay = `<div style="font-size:10px;color:#6b7280;margin-top:4px;font-weight:600;display:flex;justify-content:center;gap:8px;">
          <span style="background:#dcfce7;padding:2px 6px;border-radius:4px;color:#166534;">${filledCount}O</span>
          <span style="background:#fef3c7;padding:2px 6px;border-radius:4px;color:#92400e;">${emptyCount}E</span>
        </div>`;
      }

      const sel = selectedCyl === c.id;
      const dis = max === 0;

      return `<button class="prod-btn${sel?" sel":""}" onclick="selectCyl('${c.id}')" ${dis?"disabled":""}>
        <div class="prod-name">${c.name}</div>
        <div class="prod-price">${fmt(pr)}</div>
        ${inventoryDisplay}
        <span class="prod-stock ${sc(max)}">${sl(max)}</span>
      </button>`;
    }).join("");
  });
}

function selectCyl(id){
  selectedCyl = id;
  qty = 1;
  buildProductGrid();
  showSalePanel();
}

function showSalePanel(){
  const c = CYLINDERS.find(x => x.id === selectedCyl);
  const type = saleTypeFor(selectedCyl);
  document.getElementById("sale-panel").style.display = "block";
  document.getElementById("sale-panel-title").textContent = "Selling: " + c.name + " — " + type;
  document.getElementById("sale-cash").value = "";
  document.getElementById("sale-till").value = "";
  ["debit-client","debit-phone"].forEach(id => document.getElementById(id).value = "");
  document.getElementById("sale-debit").checked = false;
  toggleDebit();
  updateQtyDisplay();
}

function changeQty(d){
  if(!selectedCyl) return;
  readInventory(inv => {
    let max;
    if(isAccessory(selectedCyl)){
      max = inv[accessoryKey(selectedCyl)] || 0;
    } else {
      max = (inv.filled || {})[selectedCyl] || 0;
      if(currentTab === "Full Set"){
        max = Math.min(max, inv.burners || 0, inv.grills || 0);
      }
    }
    qty = Math.max(1, Math.min(max, qty + d));
    updateQtyDisplay();
  });
}

function updateQtyDisplay(){
  const pr = CYL_PRICES[selectedCyl][saleTypeFor(selectedCyl)];
  document.getElementById("qty-val").textContent = qty;
  document.getElementById("qty-minus").disabled = qty <= 1;
  document.getElementById("qty-plus").disabled = qty >= 10;
  document.getElementById("unit-price").textContent = fmt(pr);
  updateTotalAmount();
}

function updateTotalAmount(){
  const cash = parseInt(document.getElementById("sale-cash").value) || 0;
  const till = parseInt(document.getElementById("sale-till").value) || 0;
  document.getElementById("total-amount").textContent = fmt(cash + till).replace("KSh ","");
  if(selectedCyl){
    const due = CYL_PRICES[selectedCyl][saleTypeFor(selectedCyl)] * qty;
    document.getElementById("debit-amount").value = Math.max(0, due - cash - till);
  }
}

function recordSale(){
  if(!selectedCyl) return;

  const cashInput = parseInt(document.getElementById("sale-cash").value) || 0;
  const tillInput = parseInt(document.getElementById("sale-till").value) || 0;

  const onDebit = document.getElementById("sale-debit").checked;
  const client = document.getElementById("debit-client").value.trim();
  const owed = parseInt(document.getElementById("debit-amount").value) || 0;
  if(onDebit && (!client || owed <= 0)){
    toast("Enter the client name and amount owed");
    return;
  }

  if(!onDebit && cashInput === 0 && tillInput === 0){
    toast("Enter at least one payment amount");
    return;
  }

  setSyncStatus("Recording...", "syncing");

  const c = CYLINDERS.find(x => x.id === selectedCyl);
  const type = saleTypeFor(selectedCyl);
  const pr = CYL_PRICES[selectedCyl][type];

  const newSaleRef = db.ref("sales").push();
  const newSale = {
    employee: currentUser.name,
    cylId: selectedCyl,
    cylName: c.name,
    tab: type,
    qty,
    price: pr,
    cash: cashInput,
    till: tillInput,
    total: cashInput + tillInput,
    time: Date.now(),
    date: fmtDateYMD(new Date())
  };

  const updates = {};
  if(onDebit){
    const paidNow = cashInput + tillInput;
    const phone = document.getElementById("debit-phone").value.trim();
    updates["debts/" + newSaleRef.key] = { ...newSale, client, phone, paidNow, cash: 0, till: 0, total: owed };
    if(paidNow > 0){
      updates["sales/" + newSaleRef.key] = { ...newSale, client, debtId: newSaleRef.key };
    }
  } else {
    updates["sales/" + newSaleRef.key] = newSale;
  }

  if(isAccessory(selectedCyl)){
    updates["inventory/" + accessoryKey(selectedCyl)] = firebase.database.ServerValue.increment(-qty);
  } else if(currentTab === "Outrights"){
    updates["inventory/filled/" + selectedCyl] = firebase.database.ServerValue.increment(-qty);
  } else if(currentTab === "Full Set"){
    updates["inventory/filled/" + selectedCyl] = firebase.database.ServerValue.increment(-qty);
    updates["inventory/burners"] = firebase.database.ServerValue.increment(-qty);
    updates["inventory/grills"] = firebase.database.ServerValue.increment(-qty);
  } else if(currentTab === "Refill"){
    updates["inventory/filled/" + selectedCyl] = firebase.database.ServerValue.increment(-qty);
    updates["inventory/empty/" + selectedCyl] = firebase.database.ServerValue.increment(qty);
  }

  db.ref().update(updates).then(() => {
    toast((onDebit ? "Pending debt: " : "Recorded: ") + qty + "× " + c.name + " (" + type + ") — KSh " + newSale.total);
    selectedCyl = null;
    qty = 1;
    document.getElementById("sale-panel").style.display = "none";
    setSyncStatus("Synced", "synced");
  }).catch(err => {
    showFirebaseError("Save failed: " + err.message);
    setSyncStatus("Error", "error");
  });
}

let debts = [];
let payingId = null;

function toggleDebit(){
  const on = document.getElementById("sale-debit").checked;
  document.getElementById("debit-fields").style.display = on ? "block" : "none";
    document.getElementById("record-btn").textContent = on ? "Save as pending debt" : "✓ Record Sale";
}

function esc(t){
  return String(t || "").replace(/[&<>"']/g, ch => "&#" + ch.charCodeAt(0) + ";");
}

function renderDebts(){
  const el = document.getElementById("debts-list");
  if(!debts.length){ el.innerHTML = ""; return; }
  const typed = {};
  el.querySelectorAll("input").forEach(i => typed[i.id] = i.value);
  const total = debts.reduce((a,d) => a + d.total, 0);
  const field = "flex:1;min-width:90px;padding:9px;border:1px solid #d1d5db;border-radius:6px;";
  el.innerHTML = `<div class="log-title" style="margin-bottom:8px;">Pending debts (${debts.length}): ${fmt(total)}</div>` +
    [...debts].sort((a,b) => a.time - b.time).map(d => `
    <div style="border:1px solid #fcd34d;background:#fffbeb;border-radius:8px;padding:10px;margin-bottom:8px;font-size:13px;">
      <div style="display:flex;justify-content:space-between;gap:8px;"><strong>${esc(d.client)}</strong><strong>Owes ${fmt(d.total)}</strong></div>
      <div style="color:#6b7280;font-size:11px;margin:3px 0 8px;">${d.qty}× ${esc(d.cylName)} (${esc(d.tab)}) · ${d.phone ? esc(d.phone) + " · " : ""}${d.paidNow ? "deposit " + fmt(d.paidNow) + " · " : ""}sold by ${esc(d.employee)} on ${fmtDate(new Date(d.time))}</div>
      ${payingId === d.id ? `
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <input type="number" id="paid-cash" placeholder="Cash" aria-label="Cash paid" min="0" style="${field}"/>
          <input type="number" id="paid-till" placeholder="Till" aria-label="Till paid" min="0" style="${field}"/>
          <button class="date-btn" onclick="payDebt('${d.id}')">Confirm payment</button>
          <button class="date-btn secondary" onclick="openPayment(null)">Cancel</button>
        </div>`
      : `<button class="date-btn" onclick="openPayment('${d.id}')">Client has paid</button>`}
    </div>`).join("");
  el.querySelectorAll("input").forEach(i => i.value = typed[i.id] || "");
}

function openPayment(id){
  payingId = id;
  document.getElementById("debts-list").innerHTML = "";
  renderDebts();
}

function payDebt(id){
  const d = debts.find(x => x.id === id);
  if(!d) return;
  const cash = parseInt(document.getElementById("paid-cash").value) || 0;
  const till = parseInt(document.getElementById("paid-till").value) || 0;
  if(cash + till !== d.total){
    toast("Cash + Till must equal " + fmt(d.total));
    return;
  }
  const { id: _, ...record } = d;
  const updates = {};
  // if a deposit was recorded, the items are already counted in that sale
  const paidKey = d.paidNow > 0 ? id + "_paid" : id;
  updates["sales/" + paidKey] = { ...record, qty: d.paidNow > 0 ? 0 : d.qty, total: d.total, cash, till, debtId: id, fromDebt: true, soldTime: d.time, soldDate: d.date,
    paidTo: currentUser.name, time: Date.now(), date: fmtDateYMD(new Date()) };
  updates["debts/" + id] = null;
  db.ref().update(updates).then(() => {
    payingId = null;
    toast("Debt cleared: " + d.client);
  }).catch(err => showFirebaseError("Payment not saved: " + err.message));
}

function renderLog(){
  const today = fmtDateYMD(new Date());
  const todaySales = sales.filter(s=>s.date===today);
  const el = document.getElementById("sales-log");

  if(!todaySales.length){
    el.innerHTML = `<div class="empty-box"><div class="eicon">📋</div>No sales recorded yet.</div>`;
    return;
  }

  let itemNumber = 1;
  let html = todaySales.map(s => {
    let itemsHTML = "";
    for(let i = 0; i < s.qty; i++){
      itemsHTML += `<div style="font-size:11px;color:#6b7280;margin-top:2px;">Item ${itemNumber}: ${esc(s.cylName)}</div>`;
      itemNumber++;
    }

    return `
    <div class="log-item">
      <div class="log-left">
        <div class="log-main">
          ${s.qty ? s.qty + "×" : "Debt payment:"} ${esc(s.cylName)} <span style="color:#6b7280;font-weight:400;">(${esc(s.tab)})</span>
        </div>
        <div class="log-meta">
          ${esc(s.employee)} • ${fmtDT(new Date(s.time))}
        </div>
        ${itemsHTML}
      </div>
      <div class="log-right">
        <div style="font-size:12px;margin-bottom:4px;">
          <div style="color:#16a34a;font-weight:600;">💵 ${fmt(s.cash)}</div>
          <div style="color:#2563eb;font-weight:600;">📲 ${fmt(s.till)}</div>
        </div>
        <div class="log-amount">${fmt(s.total)}</div>
      </div>
    </div>`;
  }).join("");

  const totalCash = todaySales.reduce((a,s)=>a+s.cash,0);
  const totalTill = todaySales.reduce((a,s)=>a+s.till,0);
  const totalAll = todaySales.reduce((a,s)=>a+s.total,0);

  html += `<div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:12px;margin-top:12px;text-align:center;">
    <div style="font-size:11px;color:#6b7280;margin-bottom:8px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;">Today's Totals (All Staff)</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
      <div style="background:#fff;border:1px solid #e5e7eb;border-radius:6px;padding:8px;">
        <div style="font-size:10px;color:#6b7280;">💵 Cash Total</div>
        <div style="font-size:14px;font-weight:700;color:#16a34a;">${fmt(totalCash)}</div>
      </div>
      <div style="background:#fff;border:1px solid #e5e7eb;border-radius:6px;padding:8px;">
        <div style="font-size:10px;color:#6b7280;">📲 Till Total</div>
        <div style="font-size:14px;font-weight:700;color:#2563eb;">${fmt(totalTill)}</div>
      </div>
      <div style="background:#111;border-radius:6px;padding:8px;">
        <div style="font-size:10px;color:#9ca3af;">Grand Total</div>
        <div style="font-size:14px;font-weight:700;color:#fff;">${fmt(totalAll)}</div>
      </div>
    </div>
  </div>`;

  el.innerHTML = html;
}

// ============================================================
// CEO: MAIN TAB SWITCHER
// ============================================================
function setCeoMainTab(tab, el){
  document.querySelectorAll(".ceo-main-tab").forEach(b=>b.classList.remove("active"));
  el.classList.add("active");

  document.getElementById("ceo-daily-view").style.display = tab==="daily" ? "block" : "none";
  document.getElementById("ceo-monthly-sales").style.display = tab==="monthly" ? "block" : "none";
  document.getElementById("ceo-expenses-profit").style.display = tab==="expenses" ? "block" : "none";

  if(tab==="monthly"){
    document.getElementById("month-picker").value = fmtMonthYM(monthViewDate);
    renderMonthlySales();
  } else if(tab==="expenses"){
    document.getElementById("expense-month-picker").value = fmtMonthYM(expenseMonthViewDate);
    if(!document.getElementById("exp-date").value){
      document.getElementById("exp-date").value = fmtDateYMD(new Date());
    }
    renderExpensesProfit();
  }
}

function showCeoPanel(id){
  if(!id) return;
  const el = document.getElementById(id);
  if(el) el.scrollIntoView({behavior:"smooth", block:"start"});
}

// ============================================================
// CEO: DASHBOARD
// ============================================================
function initCEODash(){
  viewDate = new Date();
  document.getElementById("date-picker").value = fmtDateYMD(viewDate);

  monthViewDate = new Date();
  expenseMonthViewDate = new Date();
  document.getElementById("month-picker").value = fmtMonthYM(monthViewDate);
  document.getElementById("expense-month-picker").value = fmtMonthYM(expenseMonthViewDate);
  document.getElementById("exp-date").value = fmtDateYMD(new Date());

  renderCEODash();
}

function renderCEODash(){
  const viewDateStr = fmtDateYMD(viewDate);
  const viewSales = sales.filter(s=>s.date===viewDateStr);

  const outrights = viewSales.filter(s=>s.tab==="Outrights").reduce((a,s)=>a+s.total,0);
  const fullset = viewSales.filter(s=>s.tab==="Full Set").reduce((a,s)=>a+s.total,0);
  const refill = viewSales.filter(s=>s.tab==="Refill").reduce((a,s)=>a+s.total,0);
  const grand = viewSales.reduce((a,s) => a + s.total, 0);

  const cashTotal = viewSales.reduce((a,s)=>a+s.cash,0);
  const tillTotal = viewSales.reduce((a,s)=>a+s.till,0);

  document.getElementById("ot-outrights").textContent = fmt(outrights);
  document.getElementById("ot-fullset").textContent = fmt(fullset);
  document.getElementById("ot-refill").textContent = fmt(refill);
  document.getElementById("grand-total").textContent = fmt(grand);
  document.getElementById("cash-total").textContent = fmt(cashTotal);
  document.getElementById("till-total").textContent = fmt(tillTotal);
  document.getElementById("daily-total").textContent = fmt(grand);

  const tbody = document.getElementById("sales-table-body");
  if(!viewSales.length){
    tbody.innerHTML = `<tr><td colspan="9" class="empty-box">No sales for ${fmtDate(viewDate)}</td></tr>`;
  } else {
    let itemNumber = 1;
    tbody.innerHTML = viewSales.map(s => {
      let itemsList = "";
      for(let i = 0; i < s.qty; i++){
        itemsList += `${itemNumber}. ${esc(s.cylName)}${i < s.qty-1 ? ", " : ""}`;
        itemNumber++;
      }
      return `<tr>
        <td>${esc(s.employee)}</td>
        <td style="font-size:11px;color:#6b7280;">${itemsList}</td>
        <td>${s.qty}</td>
        <td>${esc(s.tab)}</td>
        <td style="color:#16a34a;font-weight:600;">KSh ${fmt(s.cash)}</td>
        <td style="color:#2563eb;font-weight:600;">KSh ${fmt(s.till)}</td>
        <td>KSh ${fmt(s.total)}</td>
        <td>${fmtDT(new Date(s.time))}</td>
        <td><button class="del-btn" onclick="deleteSale('${s.id}')">✕</button></td>
      </tr>`;
    }).join("");
  }

  renderCostPricesSection();
  renderProfitBreakdown();
  renderInventoryTotals();
  renderCommissionTracking();

  if(document.getElementById("ceo-monthly-sales").style.display !== "none"){
    renderMonthlySales();
  }
  if(document.getElementById("ceo-expenses-profit").style.display !== "none"){
    renderExpensesProfit();
  }
}

function changeViewDate(){
  const val = document.getElementById("date-picker").value;
  if(!val) return;
  const [y,m,d] = val.split("-");
  viewDate = new Date(y, m-1, d);
  renderCEODash();
}

function goToToday(){
  viewDate = new Date();
  document.getElementById("date-picker").value = fmtDateYMD(viewDate);
  renderCEODash();
}

function gotoPrevDay(){
  viewDate.setDate(viewDate.getDate()-1);
  document.getElementById("date-picker").value = fmtDateYMD(viewDate);
  renderCEODash();
}

function goToNextDay(){
  viewDate.setDate(viewDate.getDate()+1);
  document.getElementById("date-picker").value = fmtDateYMD(viewDate);
  renderCEODash();
}

function deleteSale(saleId){
  if(!confirm("Delete this sale? Stock will be restored.")) return;
  const s = sales.find(x=>x.id===saleId);
  if(!s) return;

  setSyncStatus("Deleting...", "syncing");
  const updates = {};
  updates["sales/" + saleId] = null;
  if(s.debtId && !s.fromDebt){
    updates["debts/" + s.debtId] = null;
  }

  if(isAccessory(s.cylId)){
    updates["inventory/" + accessoryKey(s.cylId)] = firebase.database.ServerValue.increment(s.qty);
  } else if(s.tab === "Outrights"){
    updates["inventory/filled/" + s.cylId] = firebase.database.ServerValue.increment(s.qty);
  } else if(s.tab === "Full Set"){
    updates["inventory/filled/" + s.cylId] = firebase.database.ServerValue.increment(s.qty);
    updates["inventory/burners"] = firebase.database.ServerValue.increment(s.qty);
    updates["inventory/grills"] = firebase.database.ServerValue.increment(s.qty);
  } else if(s.tab === "Refill"){
    updates["inventory/filled/" + s.cylId] = firebase.database.ServerValue.increment(s.qty);
    updates["inventory/empty/" + s.cylId] = firebase.database.ServerValue.increment(-s.qty);
  }

  db.ref().update(updates).then(() => {
    toast("Sale deleted — stock restored.");
    setSyncStatus("Synced", "synced");
  }).catch(err => {
    showFirebaseError("Delete failed: " + err.message);
    setSyncStatus("Error", "error");
  });
}

// ============================================================
// INVENTORY DISPLAY
// ============================================================
function renderInvBanner(){
  readInventory(inv => {
    const filled = inv.filled || {};
    const empty = inv.empty || {};
    const el = document.getElementById("inv-banner");

    let html = CYLINDERS.filter(c => !isAccessory(c.id)).map(c => {
      const f = filled[c.id] || 0;
      const e = empty[c.id] || 0;
      return `<div class="inv-card">
        <div class="inv-card-label">${c.name}</div>
        <div class="inv-card-row"><span class="iv-key">Filled</span><span class="iv-val ${sc(f)}">${f}</span></div>
        <div class="inv-card-row"><span class="iv-key">Empty</span><span class="iv-val">${e}</span></div>
      </div>`;
    }).join("");

    html += `<div class="inv-card">
      <div class="inv-card-label">Accessories</div>
      ${ACCESSORY_IDS.map(id => {
        const n = inv[accessoryKey(id)] || 0;
        const name = CYLINDERS.find(c => c.id === id).name;
        return `<div class="inv-card-row"><span class="iv-key">${name}</span><span class="iv-val ${sc(n)}">${n}</span></div>`;
      }).join("")}
    </div>`;

    el.innerHTML = html;
  });
}

// ============================================================
// STOCK MANAGEMENT (Sections A, B, C, D)
// ============================================================
function buildStockGrid(){
  readInventory(inv => {
    const filled = inv.filled || {}, empty = inv.empty || {};

    // ── SECTION A: REFILLS ──
    let htmlA = "";
    CYLINDERS.forEach(c => {
      if(isAccessory(c.id)) return;
      const f = filled[c.id] || 0, e = empty[c.id] || 0;
      htmlA += `<div class="stock-item">
        <span class="stock-item-name">${c.name}</span>
        <div style="display:flex;gap:6px;margin:4px 0;font-size:11px;">
          <span style="background:#dcfce7;padding:2px 6px;border-radius:4px;color:#166534;">F:${f}</span>
          <span style="background:#fef3c7;padding:2px 6px;border-radius:4px;color:#92400e;">E:${e}</span>
        </div>
        <div style="display:flex;gap:4px;align-items:center;flex-wrap:wrap;">
          <input class="stock-add-in" type="number" min="1" value="1" id="sadd-refill-${c.id}"/>
          <button class="stock-add-btn" onclick="addRefill('${c.id}')" style="background:#f59e0b;">✓ ADD</button>
          <button class="stock-add-btn" onclick="cancelAdd('sadd-refill-${c.id}')" style="background:#9ca3af;">✕</button>
        </div>
      </div>`;
    });
    const sgR = document.getElementById("stock-grid-refills");
    if(sgR) sgR.innerHTML = htmlA;

    // ── SECTION B: OUTRIGHTS ──
    let htmlB = "";
    CYLINDERS.forEach(c => {
      if(isAccessory(c.id)) return;
      const f = filled[c.id] || 0;
      const st = f>2?"ok":f>0?"low":"out";
      htmlB += stockRow(c.name, f, st, "sadd-outright-"+c.id, `addOutright('${c.id}')`, `cancelAdd('sadd-outright-${c.id}')`);
    });
    const sgO = document.getElementById("stock-grid-outrights");
    if(sgO) sgO.innerHTML = htmlB;

    // ── SECTION C: EMPTY CYLINDERS ──
    let htmlC = "";
    CYLINDERS.forEach(c => {
      if(isAccessory(c.id)) return;
      const e = empty[c.id] || 0;
      htmlC += `<div class="stock-item">
        <span class="stock-item-name">${c.name}</span>
        <div style="display:flex;gap:6px;margin:4px 0;font-size:11px;">
          <span style="background:#fef3c7;padding:2px 6px;border-radius:4px;color:#92400e;">E:${e}</span>
        </div>
        <div style="display:flex;gap:4px;align-items:center;flex-wrap:wrap;">
          <input class="stock-add-in" type="number" min="1" value="1" id="sadd-empty-${c.id}"/>
          <button class="stock-add-btn" onclick="addEmpty('${c.id}')" style="background:#6366f1;">✓ ADD</button>
        </div>
      </div>`;
    });
    const sgE = document.getElementById("stock-grid-empties");
    if(sgE) sgE.innerHTML = htmlC;

    // ── SECTION D: BURNERS & GRILLS ──
    let htmlD = "";
    ACCESSORY_IDS.forEach(id => {
      const name = CYLINDERS.find(c => c.id === id).name;
      const count = inv[accessoryKey(id)] || 0;
      const status = count > 2 ? "ok" : count > 0 ? "low" : "out";
      htmlD += stockRowAccessory(name, count, status, "sadd-acc-" + id, `addAccessory('${id}')`);
    });
    const sgA = document.getElementById("stock-grid-accessories");
    if(sgA) sgA.innerHTML = htmlD;
  });
}

function stockRow(name, count, status, inputId, addFn, cancelFn){
  return `<div class="stock-item">
    <span class="stock-item-name">${name}</span>
    <span class="stock-cur ${status}">${count}</span>
    <div style="display:flex;gap:4px;align-items:center;flex-wrap:wrap;">
      <input class="stock-add-in" type="number" min="1" value="1" id="${inputId}"/>
      <button class="stock-add-btn" onclick="${addFn}" style="background:#16a34a;">✓ ADD</button>
      <button class="stock-add-btn" onclick="${cancelFn}" style="background:#9ca3af;">✕</button>
    </div>
  </div>`;
}

function stockRowAccessory(name, count, status, inputId, addFn){
  return `<div class="stock-item">
    <span class="stock-item-name">${name}</span>
    <span class="stock-cur ${status}">${count}</span>
    <div style="display:flex;gap:4px;align-items:center;flex-wrap:wrap;">
      <input class="stock-add-in" type="number" min="1" value="1" id="${inputId}"/>
      <button class="stock-add-btn" onclick="${addFn}" style="background:#ec4899;">✓ ADD</button>
    </div>
  </div>`;
}

// Section A: Add Refills — increases filled, decreases empty
function addRefill(cylId){
  setSyncStatus("Adding refill...", "syncing");
  const inputEl = document.getElementById("sadd-refill-"+cylId);
  if(!inputEl){ toast("Input element not found"); setSyncStatus("Synced","synced"); return; }
  const n = parseInt(inputEl.value);
  if(!n||n<1){ toast("Enter a valid quantity"); setSyncStatus("Synced","synced"); return; }
  const updates = {};
  updates["inventory/filled/"+cylId] = firebase.database.ServerValue.increment(n);
  updates["inventory/empty/"+cylId] = firebase.database.ServerValue.increment(-n);
  db.ref().update(updates).then(()=>{
    const nm = CYLINDERS.find(c=>c.id===cylId).name;
    toast("✓ Added "+n+"× "+nm+" (Section A) — Filled +"+n+", Empty -"+n);
    inputEl.value=1;
    setSyncStatus("Synced","synced");
  }).catch(err=>{ showFirebaseError("Add failed: "+err.message); setSyncStatus("Error","error"); });
}

// Section B: Add Outrights — increases filled only
function addOutright(cylId){
  setSyncStatus("Adding outright...", "syncing");
  const inputEl = document.getElementById("sadd-outright-"+cylId);
  if(!inputEl){ toast("Input element not found"); setSyncStatus("Synced","synced"); return; }
  const n = parseInt(inputEl.value);
  if(!n||n<1){ toast("Enter a valid quantity"); setSyncStatus("Synced","synced"); return; }
  const updates = {};
  updates["inventory/filled/"+cylId] = firebase.database.ServerValue.increment(n);
  db.ref().update(updates).then(()=>{
    const nm = CYLINDERS.find(c=>c.id===cylId).name;
    toast("✓ Added "+n+"× "+nm+" (Section B — Outrights)");
    inputEl.value=1;
    setSyncStatus("Synced","synced");
  }).catch(err=>{ showFirebaseError("Add failed: "+err.message); setSyncStatus("Error","error"); });
}

// Section C: Add Empty Cylinders — increases empty only
function addEmpty(cylId){
  setSyncStatus("Adding empty cylinders...", "syncing");
  const inputEl = document.getElementById("sadd-empty-"+cylId);
  if(!inputEl){ toast("Input element not found"); setSyncStatus("Synced","synced"); return; }
  const n = parseInt(inputEl.value);
  if(!n||n<1){ toast("Enter a valid quantity"); setSyncStatus("Synced","synced"); return; }
  const updates = {};
  updates["inventory/empty/"+cylId] = firebase.database.ServerValue.increment(n);
  db.ref().update(updates).then(()=>{
    const nm = CYLINDERS.find(c=>c.id===cylId).name;
    toast("✓ Added "+n+"× "+nm+" (Section C — Empty Cylinders)");
    inputEl.value=1;
    setSyncStatus("Synced","synced");
  }).catch(err=>{ showFirebaseError("Add failed: "+err.message); setSyncStatus("Error","error"); });
}

// Section D: Add Burner 120, Burner 500, or Grill
function addAccessory(id){
  const inputEl = document.getElementById("sadd-acc-" + id);
  if(!inputEl){ toast("Input element not found"); return; }
  const n = parseInt(inputEl.value);
  if(!n || n < 1){ toast("Enter a valid quantity"); return; }

  setSyncStatus("Adding...", "syncing");
  const updates = {};
  updates["inventory/" + accessoryKey(id)] = firebase.database.ServerValue.increment(n);

  db.ref().update(updates).then(() => {
    const name = CYLINDERS.find(c => c.id === id).name;
    toast("✓ Added " + n + "× " + name + " (Section D)");
    inputEl.value = 1;
    setSyncStatus("Synced", "synced");
  }).catch(err => {
    showFirebaseError("Add failed: " + err.message);
    setSyncStatus("Error", "error");
  });
}

// Cancel with penalty — deducts 1 filled from Section A or B
function cancelAdd(inputId){
  const inputEl = document.getElementById(inputId);
  if(!inputEl) return;
  const parts = inputId.split("-");
  const type = parts[1];
  const cylId = parts.slice(2).join("-");
  if(!confirm("⚠️ WARNING: Canceling will deduct 1 cylinder from stock as penalty. Continue?")) return;
  setSyncStatus("Processing cancel...", "syncing");
  const updates = {};
  updates["inventory/filled/"+cylId] = firebase.database.ServerValue.increment(-1);
  const itemName = CYLINDERS.find(c=>c.id===cylId)?.name || cylId;
  toast("⚠️ Cancelled — 1 × "+itemName+" deducted"+(type==="outright"?" from Outrights stock":" from Refills stock"));
  db.ref().update(updates).then(()=>{
    inputEl.value=1;
    setSyncStatus("Synced","synced");
  }).catch(err=>{ showFirebaseError("Cancel failed: "+err.message); setSyncStatus("Error","error"); });
}

// ============================================================
// PROFIT TRACKING & COST MANAGEMENT
// ============================================================

// COST PRICES EDITOR
function renderCostPricesSection(){
  const grid = document.getElementById("cost-prices-grid");
  if(!grid) return;

  let html = "";

  CYLINDERS.forEach(c => {
    const refillCost = costPrices[c.id] ? (costPrices[c.id]["Refill"] || 0) : 0;
    const outrightsCost = costPrices[c.id] ? (costPrices[c.id]["Outrights"] || costPrices[c.id]["Sale"] || 0) : 0;
    const fullSetCost = costPrices[c.id] ? (costPrices[c.id]["Full Set"] || 0) : 0;

    if(isAccessory(c.id)){
      html += `<div style="background:#fff;border:1px solid #e5e7eb;border-radius:8px;padding:12px;margin-bottom:10px;">
        <div style="font-size:13px;font-weight:700;color:#111;margin-bottom:10px;">${c.name}</div>
        <div style="display:flex;gap:8px;align-items:center;">
          <label style="font-size:11px;color:#6b7280;font-weight:600;">Sale:</label>
          <input type="number" value="${outrightsCost}" id="cost-${c.id}-sale" class="cost-input" onchange="updateCostPrice('${c.id}', 'Sale')"/>
          <span style="font-size:11px;color:#6b7280;">KSh</span>
        </div>
      </div>`;
    } else {
      html += `<div style="background:#fff;border:1px solid #e5e7eb;border-radius:8px;padding:12px;margin-bottom:10px;">
        <div style="font-size:13px;font-weight:700;color:#111;margin-bottom:10px;">${c.name}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">
          <div>
            <label style="font-size:10px;color:#6b7280;font-weight:600;display:block;margin-bottom:4px;">🔄 Refill</label>
            <input type="number" value="${refillCost}" id="cost-${c.id}-refill" class="cost-input" onchange="updateCostPrice('${c.id}', 'Refill')"/>
          </div>
          <div>
            <label style="font-size:10px;color:#6b7280;font-weight:600;display:block;margin-bottom:4px;">📦 Outrights</label>
            <input type="number" value="${outrightsCost}" id="cost-${c.id}-outrights" class="cost-input" onchange="updateCostPrice('${c.id}', 'Outrights')"/>
          </div>
          <div>
            <label style="font-size:10px;color:#6b7280;font-weight:600;display:block;margin-bottom:4px;">⚙️ Full Set</label>
            <input type="number" value="${fullSetCost}" id="cost-${c.id}-fullset" class="cost-input" onchange="updateCostPrice('${c.id}', 'Full Set')"/>
          </div>
        </div>
      </div>`;
    }
  });

  grid.innerHTML = html;
}

// Updates one cost cell for a cylinder
function updateCostPrice(cylId, type){
  const inputId = `cost-${cylId}-${type.toLowerCase().replace(" ", "")}`;
  const input = document.getElementById(inputId);
  if(!input) return;

  const newCost = parseInt(input.value) || 0;
  if(!costPrices[cylId]) costPrices[cylId] = {};
  costPrices[cylId][type] = newCost;
  db.ref("costPrices/" + cylId + "/" + type).set(newCost)
    .catch(err => showFirebaseError("Cost not saved: " + err.message));

  const cylName = CYLINDERS.find(c=>c.id===cylId)?.name || cylId;
  toast("✓ Updated "+cylName+" "+type+" cost to "+fmt(newCost));

  renderProfitBreakdown();

  if(document.getElementById("ceo-monthly-sales").style.display !== "none"){
    renderMonthlySales();
  }
  if(document.getElementById("ceo-expenses-profit").style.display !== "none"){
    renderExpensesProfit();
  }
}

// DAILY PROFIT BREAKDOWN
function renderProfitBreakdown(){
  const viewDateStr = fmtDateYMD(viewDate);
  const viewSales = sales.filter(s=>s.date===viewDateStr);
  const el = document.getElementById("profit-breakdown");

  if(!viewSales.length){
    el.innerHTML = `<div class="empty-box" style="padding:16px;"><div class="eicon">📊</div>No sales for this date</div>`;
    return;
  }

  let html = "";
  let totalProfit = 0;

  viewSales.forEach((s, idx) => {
    const cost = s.qty === 0 ? 0 : getCostPrice(s.cylId, s.tab);
    const selling = s.total;
    const profit = selling - cost;
    totalProfit += profit;

    const profitColor = profit >= 0 ? "#16a34a" : "#dc2626";
    const profitIcon = profit >= 0 ? "✓" : "✗";

    html += `
    <div style="background:#fff;border:1px solid #e5e7eb;border-radius:6px;padding:10px;margin-bottom:8px;">
      <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:6px;">
        <div style="font-size:12px;font-weight:600;color:#111;">
          ${idx+1}. ${esc(s.cylName)} (${esc(s.tab)})
        </div>
        <div style="font-size:11px;color:#6b7280;">${fmtDT(new Date(s.time))}</div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;font-size:11px;">
        <div style="background:#f9fafb;padding:6px;border-radius:4px;">
          <div style="color:#6b7280;margin-bottom:2px;">Cost (${esc(s.tab)})</div>
          <div style="font-weight:700;color:#111;">${fmt(cost)}</div>
        </div>
        <div style="background:#f9fafb;padding:6px;border-radius:4px;">
          <div style="color:#6b7280;margin-bottom:2px;">Sold For</div>
          <div style="font-weight:700;color:#111;">${fmt(selling)}</div>
        </div>
        <div style="background:${profit >= 0 ? '#dcfce7' : '#fee2e2'};padding:6px;border-radius:4px;">
          <div style="color:#6b7280;margin-bottom:2px;">PROFIT</div>
          <div style="font-weight:700;color:${profitColor};">${profitIcon} ${fmt(Math.abs(profit))}</div>
        </div>
      </div>
    </div>`;
  });

  html += `
  <div style="background:#111;border-radius:6px;padding:12px;margin-top:12px;text-align:center;">
    <div style="font-size:12px;color:#9ca3af;margin-bottom:4px;text-transform:uppercase;font-weight:600;">TOTAL DAILY PROFIT</div>
    <div style="font-size:22px;font-weight:700;color:${totalProfit >= 0 ? '#4ade80' : '#f87171'};letter-spacing:1px;">
      ${totalProfit >= 0 ? '✓' : '✗'} ${fmt(Math.abs(totalProfit))}
    </div>
  </div>`;

  el.innerHTML = html;
}

function renderInventoryTotals(){
  readInventory(inv => {
    const filled = inv.filled || {};
    const empty = inv.empty || {};

    let totalFilled = 0;
    let totalEmpty = 0;

    CYLINDERS.forEach(c => {
      if(!isAccessory(c.id)){
        totalFilled += filled[c.id] || 0;
        totalEmpty += empty[c.id] || 0;
      }
    });

    const totalAll = totalFilled + totalEmpty;

    const el = document.getElementById("inventory-totals");
    el.innerHTML = `
      <div style="background:#fff;border:1px solid #e5e7eb;border-radius:6px;padding:10px;text-align:center;">
        <div style="font-size:10px;color:#6b7280;margin-bottom:4px;font-weight:600;text-transform:uppercase;">Filled Cylinders</div>
        <div style="font-size:18px;font-weight:700;color:#16a34a;">${totalFilled}</div>
      </div>
      <div style="background:#fff;border:1px solid #e5e7eb;border-radius:6px;padding:10px;text-align:center;">
        <div style="font-size:10px;color:#6b7280;margin-bottom:4px;font-weight:600;text-transform:uppercase;">Empty Cylinders</div>
        <div style="font-size:18px;font-weight:700;color:#f59e0b;">${totalEmpty}</div>
      </div>
      <div style="background:#111;border-radius:6px;padding:10px;text-align:center;">
        <div style="font-size:10px;color:#9ca3af;margin-bottom:4px;font-weight:600;text-transform:uppercase;">Total Cylinders</div>
        <div style="font-size:18px;font-weight:700;color:#fff;">${totalAll}</div>
      </div>
    `;
  });
}

function renderCommissionTracking(){
  const el = document.getElementById("commission-tracking");
  if(!el) return;

  const viewedYear = viewDate.getFullYear();
  const viewedMonth = viewDate.getMonth();
  const viewedDay = viewDate.getDate();

  let html = "";
  let cumulativeTotal = 0;

  for(let day = 1; day <= viewedDay; day++){
    const currentDate = new Date(viewedYear, viewedMonth, day);
    const dateStr = fmtDateYMD(currentDate);
    const daySales = sales.filter(s => s.date === dateStr);

    if(daySales.length === 0) continue;

    const employeeSales = {};
    daySales.forEach(s => {
      if(!employeeSales[s.employee]) employeeSales[s.employee] = 0;
      employeeSales[s.employee] += s.qty;
    });

    let dayTotal = 0;
    let dailyCommissionHTML = "";

    Object.keys(employeeSales).forEach(employee => {
      const qty = employeeSales[employee];
      let commission = 0;

      if(qty >= 5 && qty <= 9) commission = 100;
      else if(qty >= 10 && qty <= 14) commission = 200;
      else if(qty >= 15 && qty <= 19) commission = 300;

      if(commission > 0){
        dayTotal += commission;
        dailyCommissionHTML += `<div style="font-size:11px;color:#6b7280;margin-bottom:4px;">
          <span style="font-weight:600;">${esc(employee)}</span>: ${qty} cylinders → KSh ${commission}
        </div>`;
      }
    });

    cumulativeTotal += dayTotal;

    html += `
    <div style="background:#fff;border:1px solid #e5e7eb;border-radius:6px;padding:10px;margin-bottom:8px;">
      <div style="font-size:12px;font-weight:600;color:#111;margin-bottom:8px;">📅 Date ${day}</div>
      ${dailyCommissionHTML}
      <div style="background:#f9fafb;padding:8px;border-radius:4px;margin-top:8px;font-weight:600;color:#111;">
        Daily Total: KSh ${dayTotal}
      </div>
    </div>`;
  }

  html += `
  <div style="background:#111;border-radius:6px;padding:12px;margin-top:12px;text-align:center;">
    <div style="font-size:11px;color:#9ca3af;margin-bottom:4px;text-transform:uppercase;font-weight:600;letter-spacing:.05em;">Cumulative Monthly Total (Day 1 - Day ${viewedDay})</div>
    <div style="font-size:22px;font-weight:700;color:#fbbf24;letter-spacing:1px;">KSh ${fmt(cumulativeTotal)}</div>
  </div>`;

  el.innerHTML = html;
}

// ============================================================
// MONTHLY SALES — total profit made each day, summed for the month
// ============================================================
function getDailyProfit(dateStr){
  const daySales = sales.filter(s=>s.date===dateStr);
  let salesTotal = 0, profit = 0;
  daySales.forEach(s=>{
    const cost = s.qty === 0 ? 0 : getCostPrice(s.cylId, s.tab);
    salesTotal += s.total;
    profit += (s.total - cost);
  });
  return { salesTotal, profit, count: daySales.length };
}

function getMonthProfitTotals(year, month){
  const daysInMonth = new Date(year, month+1, 0).getDate();
  let monthTotalSales = 0, monthTotalProfit = 0, daysWithSales = 0;
  const dayRows = [];
  for(let day=1; day<=daysInMonth; day++){
    const d = new Date(year, month, day);
    const dateStr = fmtDateYMD(d);
    const { salesTotal, profit, count } = getDailyProfit(dateStr);
    if(count===0) continue;
    daysWithSales++;
    monthTotalSales += salesTotal;
    monthTotalProfit += profit;
    dayRows.push({ d, dateStr, salesTotal, profit, count });
  }
  return { monthTotalSales, monthTotalProfit, daysWithSales, dayRows };
}

function renderMonthlySales(){
  const year = monthViewDate.getFullYear();
  const month = monthViewDate.getMonth();
  const el = document.getElementById("monthly-sales-content");

  const { monthTotalSales, monthTotalProfit, daysWithSales, dayRows } = getMonthProfitTotals(year, month);

  let html = `<div class="inv-section-title">📈 Daily Profit — ${getMonthName(monthViewDate)}</div>`;

  if(!dayRows.length){
    html += `<div class="empty-box"><div class="eicon">📈</div>No sales recorded for ${getMonthName(monthViewDate)}</div>`;
  } else {
    const rows = dayRows.map(r => {
      const profitColor = r.profit>=0 ? "#16a34a" : "#dc2626";
      return `<tr>
        <td>${fmtDate(r.d)}</td>
        <td>${r.count}</td>
        <td>KSh ${fmt(r.salesTotal)}</td>
        <td style="color:${profitColor};font-weight:700;">KSh ${fmt(r.profit)}</td>
      </tr>`;
    }).join("");

    html += `<table class="sales-table">
      <thead><tr><th>Date</th><th>Sales Count</th><th>Total Sales</th><th>Profit That Day</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
  }

  const profitColorBig = monthTotalProfit>=0 ? "#4ade80" : "#f87171";
  html += `
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:16px;">
      <div class="ot-card"><div class="ot-label">Total Sales — ${getMonthName(monthViewDate)}</div><div class="ot-val">KSh ${fmt(monthTotalSales)}</div></div>
      <div class="ot-card"><div class="ot-label">Days With Sales</div><div class="ot-val">${daysWithSales}</div></div>
    </div>
    <div class="grand-box">
      <span class="gl">Total Profit — ${getMonthName(monthViewDate)}</span>
      <span class="gv" style="color:${profitColorBig};">KSh ${fmt(monthTotalProfit)}</span>
    </div>`;

  el.innerHTML = html;
}

function changeMonthView(){
  const val = document.getElementById("month-picker").value;
  if(!val) return;
  const [y,m] = val.split("-");
  monthViewDate = new Date(y, m-1, 1);
  renderMonthlySales();
}

function goToThisMonth(){
  monthViewDate = new Date();
  document.getElementById("month-picker").value = fmtMonthYM(monthViewDate);
  renderMonthlySales();
}

function gotoPrevMonth(){
  monthViewDate.setMonth(monthViewDate.getMonth()-1);
  document.getElementById("month-picker").value = fmtMonthYM(monthViewDate);
  renderMonthlySales();
}

function gotoNextMonth(){
  monthViewDate.setMonth(monthViewDate.getMonth()+1);
  document.getElementById("month-picker").value = fmtMonthYM(monthViewDate);
  renderMonthlySales();
}

// ============================================================
// EXPENSES & PROFIT
// ============================================================
function addExpense(){
  const category = document.getElementById("exp-category").value;
  const desc = document.getElementById("exp-desc").value.trim();
  const amount = parseInt(document.getElementById("exp-amount").value) || 0;
  const dateVal = document.getElementById("exp-date").value || fmtDateYMD(new Date());

  if(amount<=0){ toast("Enter a valid amount"); return; }

  setSyncStatus("Adding expense...", "syncing");
  const newExpense = {
    category,
    description: desc || category,
    amount,
    date: dateVal,
    addedBy: currentUser.name,
    time: Date.now()
  };

  db.ref("expenses").push(newExpense).then(()=>{
    toast("✓ Expense added: "+category+" — KSh "+fmt(amount));
    document.getElementById("exp-desc").value = "";
    document.getElementById("exp-amount").value = "";
    setSyncStatus("Synced", "synced");
  }).catch(err=>{
    showFirebaseError("Add expense failed: "+err.message);
    setSyncStatus("Error", "error");
  });
}

function deleteExpense(expId){
  if(!confirm("Delete this expense?")) return;
  setSyncStatus("Deleting...", "syncing");
  db.ref("expenses/"+expId).remove().then(()=>{
    toast("Expense deleted");
    setSyncStatus("Synced", "synced");
  }).catch(err=>{
    showFirebaseError("Delete failed: "+err.message);
    setSyncStatus("Error", "error");
  });
}

function renderExpensesProfit(){
  const listEl = document.getElementById("expenses-list");
  const summaryEl = document.getElementById("net-profit-summary");
  if(!listEl || !summaryEl) return;

  const year = expenseMonthViewDate.getFullYear();
  const month = expenseMonthViewDate.getMonth();
  const monthStr = year+"-"+String(month+1).padStart(2,"0");

  const monthExpenses = expenses.filter(e => e.date && e.date.startsWith(monthStr));

  if(!monthExpenses.length){
    listEl.innerHTML = `<div class="empty-box"><div class="eicon">💸</div>No expenses recorded for ${getMonthName(expenseMonthViewDate)}</div>`;
  } else {
    listEl.innerHTML = monthExpenses.slice().sort((a,b)=>b.time-a.time).map(e => `
      <div class="log-item">
        <div class="log-left">
          <div class="log-main">${esc(e.category)} — ${esc(e.description)}</div>
          <div class="log-meta">${esc(e.date)} • added by ${esc(e.addedBy)}</div>
        </div>
        <div class="log-right" style="display:flex;align-items:center;gap:8px;">
          <div class="log-amount" style="color:#dc2626;">- KSh ${fmt(e.amount)}</div>
          <button class="del-btn" onclick="deleteExpense('${e.id}')">✕</button>
        </div>
      </div>
    `).join("");
  }

  const totalExpenses = monthExpenses.reduce((a,e)=>a+e.amount,0);
  const { monthTotalProfit } = getMonthProfitTotals(year, month);
  const netProfit = monthTotalProfit - totalExpenses;
  const netColor = netProfit>=0 ? "#4ade80" : "#f87171";

  summaryEl.innerHTML = `
    <div class="inv-section-title">💰 Net Profit — ${getMonthName(expenseMonthViewDate)}</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;">
      <div class="ot-card"><div class="ot-label">Monthly Sales Profit</div><div class="ot-val" style="color:#16a34a;">KSh ${fmt(monthTotalProfit)}</div></div>
      <div class="ot-card"><div class="ot-label">Total Expenses</div><div class="ot-val" style="color:#dc2626;">KSh ${fmt(totalExpenses)}</div></div>
      <div class="ot-card"><div class="ot-label">Net Profit</div><div class="ot-val" style="color:${netProfit>=0?'#16a34a':'#dc2626'};">KSh ${fmt(netProfit)}</div></div>
    </div>
    <div class="grand-box">
      <span class="gl">Net Profit (Monthly Sales Profit − Expenses)</span>
      <span class="gv" style="color:${netColor};">KSh ${fmt(netProfit)}</span>
    </div>`;
}

function changeExpenseMonthView(){
  const val = document.getElementById("expense-month-picker").value;
  if(!val) return;
  const [y,m] = val.split("-");
  expenseMonthViewDate = new Date(y, m-1, 1);
  renderExpensesProfit();
}

function goToThisExpenseMonth(){
  expenseMonthViewDate = new Date();
  document.getElementById("expense-month-picker").value = fmtMonthYM(expenseMonthViewDate);
  renderExpensesProfit();
}

function gotoPrevExpenseMonth(){
  expenseMonthViewDate.setMonth(expenseMonthViewDate.getMonth()-1);
  document.getElementById("expense-month-picker").value = fmtMonthYM(expenseMonthViewDate);
  renderExpensesProfit();
}

function gotoNextExpenseMonth(){
  expenseMonthViewDate.setMonth(expenseMonthViewDate.getMonth()+1);
  document.getElementById("expense-month-picker").value = fmtMonthYM(expenseMonthViewDate);
  renderExpensesProfit();
}

// ============================================================
// INIT
// ============================================================
function seedInventory(){
  db.ref("inventory").once("value", snap => {
    if(snap.val()) return;
    db.ref("inventory").set({ filled: START_FILLED, empty: START_EMPTY, burners: START_BURNERS,
      burners500: START_BURNER_500, grills: START_GRILLS })
      .catch(err => showFirebaseError("Init failed: " + err.message));
  });
}

initFirebase();
watchAuth();
