"use strict";

/* ============ SETTINGS: edit these ============ */
const SETTINGS = {
  shopName: "Blessing Outfitters",
  currency: "KSh ",
  whatsappNumber: "254728653927", // digits only, with country code, no + or spaces
  displayPhone: "+254 728 653 927",

  /* PAYMENT DETAILS: fill in your real details between the quotes.
     Anything left empty is hidden and customers are told details come on WhatsApp. */
  mpesa: {
    paybill: "",     // Paybill business number
    account: "",     // Account number customers use with the Paybill
    till: "",        // Buy Goods till number (use this OR Paybill)
    sendMoney: "",   // Personal M-Pesa number, if you accept Send Money
    name: ""         // Registered name shown on M-Pesa
  },
  airtel: {
    number: "",      // Airtel Money number
    name: ""         // Registered name
  },
  card: {
    link: ""         // Secure payment link from your card provider (e.g. Pesapal, Flutterwave, DPO)
  },
  bank: {
    bankName: "",
    accountName: "",
    accountNumber: "",
    branch: ""
  },
  auth: {
    demoMode: true   // true: Google / Apple buttons run a local demo sign-in. Set false once real sign-in is connected.
  },
  cod: {
    note: "Pay in cash when your order is handed over. We confirm delivery areas and fees on WhatsApp."
  }
};

/* ============ DEPARTMENTS & PRODUCTS: add or edit items ============ */
const DEPARTMENTS = [
  { id: "uniforms",    name: "Uniforms",    blurb: "Shirts, blouses, trousers, skirts, sweaters and blazers." },
  { id: "sportswear",  name: "Sportswear",  blurb: "Kit for PE lessons and sports day." },
  { id: "shoes",       name: "Shoes",       blurb: "School shoes, sports shoes and socks." },
  { id: "bags",        name: "Bags",        blurb: "Backpacks and lunch bags." },
  { id: "accessories", name: "Accessories", blurb: "Ties, bottles and stationery." }
];

const SIZES_CLOTHES = ["Age 4-5", "Age 6-7", "Age 8-9", "Age 10-11", "Age 12-13", "Age 14+"];
const SIZES_SHOES = ["28", "30", "32", "34", "36", "38", "40", "42"];
const SIZES_ONE = ["One size"];

/* label: true lets the customer add a name label for that item */
const PRODUCTS = [
  { id: 1,  dept: "uniforms", sub: "Shirts & Blouses",    name: "Short-sleeve school shirt", price: 650,  sizes: SIZES_CLOTHES, color: "#2a4170", icon: "top",    label: true,  note: "White, easy-iron cotton blend" },
  { id: 2,  dept: "uniforms", sub: "Shirts & Blouses",    name: "Long-sleeve school shirt",  price: 800,  sizes: SIZES_CLOTHES, color: "#35508a", icon: "top",    label: true,  note: "White, button cuffs" },
  { id: 3,  dept: "uniforms", sub: "Shirts & Blouses",    name: "Girls' blouse with collar", price: 750,  sizes: SIZES_CLOTHES, color: "#4a6aa8", icon: "top",    label: true,  note: "Soft collar, tuck-in cut" },
  { id: 4,  dept: "uniforms", sub: "Trousers, Skirts & Shorts",    name: "School trousers",           price: 950,  sizes: SIZES_CLOTHES, color: "#1f3a5f", icon: "bottom", label: true,  note: "Grey, reinforced knees" },
  { id: 5,  dept: "uniforms", sub: "Trousers, Skirts & Shorts",    name: "Pleated skirt",             price: 900,  sizes: SIZES_CLOTHES, color: "#7a2e3a", icon: "bottom", label: true,  note: "Pleated, adjustable waist" },
  { id: 6,  dept: "uniforms", sub: "Trousers, Skirts & Shorts",    name: "School shorts",             price: 700,  sizes: SIZES_CLOTHES, color: "#2d4a6b", icon: "bottom", label: true,  note: "Elastic back waist" },
  { id: 7,  dept: "uniforms", sub: "Sweaters & Blazers",    name: "School sweater",            price: 1200, sizes: SIZES_CLOTHES, color: "#14284b", icon: "top",    label: true,  note: "V-neck knit, school colours" },
  { id: 8,  dept: "uniforms", sub: "Sweaters & Blazers",    name: "School blazer",             price: 2000, sizes: SIZES_CLOTHES, color: "#0f1f3d", icon: "top",    label: true,  note: "Lined, embroidered badge option" },

  { id: 17, dept: "sportswear",  name: "PE T-shirt",                price: 600,  sizes: SIZES_CLOTHES, color: "#2e7d6b", icon: "top",    label: true,  note: "Breathable, school colours" },
  { id: 18, dept: "sportswear",  name: "Sports shorts",             price: 500,  sizes: SIZES_CLOTHES, color: "#2a7aa8", icon: "bottom", label: true,  note: "Light, elastic waist" },
  { id: 19, dept: "sportswear",  name: "Tracksuit",                 price: 1800, sizes: SIZES_CLOTHES, color: "#35508a", icon: "top",    label: true,  note: "Jacket and trousers set" },

  { id: 9,  dept: "shoes",       name: "Black school shoes",        price: 1500, sizes: SIZES_SHOES,   color: "#3b3f4a", icon: "shoe",   label: false, note: "Leather look, hard-wearing sole" },
  { id: 10, dept: "shoes",       name: "Sports shoes",              price: 1400, sizes: SIZES_SHOES,   color: "#4d5568", icon: "shoe",   label: false, note: "White, for PE" },
  { id: 11, dept: "shoes",       name: "School socks (3 pairs)",    price: 400,  sizes: ["Small", "Medium", "Large"], color: "#5b6b8c", icon: "shoe", label: false, note: "Grey or white, ribbed" },

  { id: 12, dept: "bags",        name: "School backpack",           price: 1300, sizes: SIZES_ONE,     color: "#b3541e", icon: "bag",    label: true,  note: "Padded straps, water-resistant" },
  { id: 13, dept: "bags",        name: "Lunch bag",                 price: 500,  sizes: SIZES_ONE,     color: "#2e7d6b", icon: "bag",    label: true,  note: "Insulated, wipe-clean" },

  { id: 14, dept: "accessories", name: "School tie",                price: 300,  sizes: SIZES_ONE,     color: "#7a2e3a", icon: "tie",    label: false, note: "Clip-on, school stripes" },
  { id: 15, dept: "accessories", name: "Water bottle",              price: 350,  sizes: SIZES_ONE,     color: "#2a7aa8", icon: "bag",    label: true,  note: "500 ml, leak-proof lid" },
  { id: 16, dept: "accessories", name: "Stationery set",            price: 450,  sizes: SIZES_ONE,     color: "#c28a00", icon: "bag",    label: false, note: "Pens, pencils, ruler, eraser" }
];

const ICONS = {
  top:    '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 8l-14 8 6 12 6-3v31h24V25l6 3 6-12-14-8c-2 5-6 8-10 8s-8-3-10-8z"/></svg>',
  bottom: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M16 6h32l4 52H35l-3-30-3 30H12z"/></svg>',
  shoe:   '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 40c8 0 12-4 14-12l8 6c4 3 10 4 18 6 8 2 12 4 12 10v4H6z"/></svg>',
  bag:    '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M24 10a8 8 0 0116 0h4a6 6 0 016 6v38a4 4 0 01-4 4H18a4 4 0 01-4-4V16a6 6 0 016-6zm4 0h8a4 4 0 00-8 0z"/></svg>',
  tie:    '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M26 6h12l-3 10 7 36-10 8-10-8 7-36z"/></svg>'
};

/* ============ HELPERS & STATE ============ */
const STORAGE_KEY = "blessing-outfitters-cart";
const $ = (id) => document.getElementById(id);
const money = (n) => SETTINGS.currency + Math.round(n).toLocaleString("en-KE");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const findProduct = (id) => PRODUCTS.find((p) => p.id === id);

let cart = loadCart();

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    return saved.filter((i) => findProduct(i.id)).map((i) => ({ id: i.id, size: i.size, label: i.label || "", qty: i.qty }));
  } catch (e) { return []; }
}
function saveCart() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (e) { /* storage unavailable */ }
}

/* ============ ACCOUNTS (log in, sign up, Google / Apple) ============ */
const USERS_KEY = "blessing-users";
const SESSION_KEY = "blessing-session";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const memStore = {};
const kv = {
  get(k) { try { const v = localStorage.getItem(k); return v === null ? (memStore[k] ?? null) : v; } catch (e) { return memStore[k] ?? null; } },
  set(k, v) { try { localStorage.setItem(k, v); delete memStore[k]; } catch (e) { memStore[k] = v; } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } delete memStore[k]; }
};
const getUsers = () => { try { return JSON.parse(kv.get(USERS_KEY)) || []; } catch (e) { return []; } };
const saveUsers = (list) => kv.set(USERS_KEY, JSON.stringify(list));
const getSession = () => { try { return JSON.parse(kv.get(SESSION_KEY)); } catch (e) { return null; } };
function setSession(user, provider) {
  kv.set(SESSION_KEY, JSON.stringify({ name: user.name, email: user.email, phone: user.phone || "", provider }));
}
function go(name) {
  if (window.__previewNav) { window.__previewNav(name); return; }
  location.href = name === "login" ? "login.html" : name === "order" ? "order.html" : "index.html";
}

/* Keep visitors out of the store until they are logged in */
if (!window.__preview) {
  const onLogin = !!$("authForms");
  if (!getSession() && !onLogin) location.replace("login.html");
  else if (getSession() && onLogin) location.replace("index.html");
}

const toB64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
async function hashPassword(password, saltB64) {
  const salt = saltB64 ? Uint8Array.from(atob(saltB64), (c) => c.charCodeAt(0)) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" }, key, 256);
  return { salt: toB64(salt), hash: toB64(bits) };
}

function updateUserUI() {
  const s = getSession();
  if ($("sbName")) $("sbName").textContent = s ? s.name : "Blessing Outfitters";
  if ($("sbSub")) $("sbSub").textContent = s ? (s.provider === "email" ? s.email : "Signed in with " + s.provider) : "School uniforms";
  if ($("sbAvatar")) $("sbAvatar").textContent = s ? s.name.trim().charAt(0).toUpperCase() : "B";
}
function prefillCustomer() {
  const s = getSession();
  if (!s || !$("custName")) return;
  if (!$("custName").value) $("custName").value = s.name;
  if (!$("custPhone").value && s.phone) $("custPhone").value = s.phone;
}
function afterAuth() {
  updateUserUI();
  prefillCustomer();
  go("home");
}
function logout() {
  kv.del(SESSION_KEY);
  ["custName", "custPhone", "custAddress", "custNotes"].forEach((id) => { if ($(id)) $(id).value = ""; });
  updateUserUI();
  if (window.__showAuthTab) window.__showAuthTab("login");
  go("login");
}
if ($("logoutBtn")) $("logoutBtn").addEventListener("click", logout);

(function initAuth() {
  if (!$("authForms")) return;
  const err = $("authError");
  const say = (msg) => { err.textContent = msg; err.hidden = !msg; return false; };
  let tab = "login";
  let provider = "Google";

  function showTab(name) {
    tab = name;
    const login = name === "login";
    $("tabLogin").setAttribute("aria-selected", String(login));
    $("tabSignup").setAttribute("aria-selected", String(!login));
    $("tabLogin").tabIndex = login ? 0 : -1;
    $("tabSignup").tabIndex = login ? -1 : 0;
    $("loginForm").hidden = !login;
    $("signupForm").hidden = login;
    $("socialForm").hidden = true;
    $("tabsBar").hidden = false;
    $("socialBlock").hidden = false;
    $("authTitle").textContent = login ? "Welcome back" : "Create your account";
    $("authSub").textContent = login ? "Log in to open the store." : "Sign up to start ordering uniforms.";
    say("");
    resetNote();
  }
  function resetNote() {
    $("authNote").textContent = SETTINGS.auth.demoMode ? "Your account is saved on this device." : "";
  }
  $("tabLogin").addEventListener("click", () => showTab("login"));
  $("tabSignup").addEventListener("click", () => showTab("signup"));
  $("tabsBar").addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { showTab(tab === "login" ? "signup" : "login"); $(tab === "login" ? "tabLogin" : "tabSignup").focus(); }
  });

  document.querySelectorAll(".pw-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = $(btn.dataset.target);
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
      btn.setAttribute("aria-pressed", String(show));
    });
  });

  $("forgotBtn").addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = "https://wa.me/" + SETTINGS.whatsappNumber;
    a.target = "_blank"; a.rel = "noopener"; a.textContent = "WhatsApp";
    $("authNote").textContent = "To reset your password, message us on ";
    $("authNote").appendChild(a);
    $("authNote").append(" and we will help you get back in.");
  });

  $("signupForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("signupName").value.trim();
    const email = $("signupEmail").value.trim().toLowerCase();
    const phone = $("signupPhone").value.trim();
    const pw = $("signupPassword").value;
    if (name.length < 2) return say("Enter your full name.");
    if (!EMAIL_RE.test(email)) return say("Enter a valid email address.");
    if (phone && phone.replace(/\D/g, "").length < 9) return say("Enter a valid phone number, or leave it empty.");
    if (pw.length < 8) return say("Use a password of at least 8 characters.");
    if (pw !== $("signupConfirm").value) return say("The two passwords do not match.");
    const users = getUsers();
    if (users.some((u) => u.email === email)) return say("An account with this email already exists. Log in instead.");
    if (!window.crypto || !crypto.subtle) return say("This browser cannot create accounts securely. Try a newer browser.");
    const { salt, hash } = await hashPassword(pw);
    const user = { name, email, phone, salt, hash };
    users.push(user);
    saveUsers(users);
    setSession(user, "email");
    $("signupForm").reset();
    afterAuth();
  });

  $("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = $("loginEmail").value.trim().toLowerCase();
    const pw = $("loginPassword").value;
    if (!EMAIL_RE.test(email) || !pw) return say("Enter your email and password.");
    const user = getUsers().find((u) => u.email === email);
    if (!user) return say("Email or password is incorrect.");
    if (!user.hash) return say("This email was used with Google or Apple. Use that button to log in.");
    if (!window.crypto || !crypto.subtle) return say("This browser cannot check passwords securely. Try a newer browser.");
    const { hash } = await hashPassword(pw, user.salt);
    if (hash !== user.hash) return say("Email or password is incorrect.");
    setSession(user, "email");
    $("loginForm").reset();
    afterAuth();
  });

  document.querySelectorAll("[data-provider]").forEach((btn) => {
    btn.addEventListener("click", () => {
      provider = btn.dataset.provider;
      $("socialTitle").textContent = "Continue with " + (provider === "Apple" ? "Apple / iCloud" : "Google");
      $("loginForm").hidden = true; $("signupForm").hidden = true;
      $("tabsBar").hidden = true; $("socialBlock").hidden = true;
      $("socialForm").hidden = false;
      $("authTitle").textContent = provider === "Apple" ? "Apple / iCloud" : "Google";
      $("authSub").textContent = "Confirm your details to open the store.";
      say("");
      $("authNote").textContent = SETTINGS.auth.demoMode ? "Demo sign-in: no real " + provider + " account is contacted." : "";
      $("socialName").focus();
    });
  });
  $("socialBack").addEventListener("click", () => showTab(tab));
  $("socialForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("socialName").value.trim();
    const email = $("socialEmail").value.trim().toLowerCase();
    if (name.length < 2) return say("Enter your name.");
    if (!EMAIL_RE.test(email)) return say("Enter a valid email address.");
    const users = getUsers();
    let user = users.find((u) => u.email === email);
    if (user && user.hash) return say("This email already has a password account. Log in with your password.");
    if (!user) { user = { name, email, phone: "" }; users.push(user); saveUsers(users); }
    setSession(user, provider);
    $("socialForm").reset();
    afterAuth();
  });

  window.__showAuthTab = showTab;
  showTab("login");
})();

/* ============ DEPARTMENT CARDS ============ */
function cardHTML(p) {
  return `
    <li class="pcard">
      <div class="pcard-art" style="--swatch:${p.color}">${ICONS[p.icon]}<span class="pcard-price">${money(p.price)}</span></div>
      <div class="pcard-body">
        <strong class="pname">${p.name}</strong>
        <p class="meta">${p.note}</p>
        <div class="pcard-opts">
          <label class="sr-only" for="size-${p.id}">Size for ${p.name}</label>
          <select id="size-${p.id}">${p.sizes.map((s) => `<option>${s}</option>`).join("")}</select>
          ${p.label ? `<label class="sr-only" for="label-${p.id}">Name label for ${p.name}</label>
          <input type="text" id="label-${p.id}" maxlength="24" placeholder="Name label (optional)" autocomplete="off">` : ""}
        </div>
        <button class="add" type="button" data-add="${p.id}">Add to cart</button>
      </div>
    </li>`;
}

function renderDepartments() {
  const host = $("departments");
  if (!host) return;
  $("deptNav").innerHTML = DEPARTMENTS.map((d) => `<a class="chip" href="#dept-${d.id}">${d.name}</a>`).join("");
  host.innerHTML = DEPARTMENTS.map((d) => {
    const groups = [];
    PRODUCTS.filter((p) => p.dept === d.id).forEach((p) => {
      const key = p.sub || "";
      let g = groups.find((x) => x.key === key);
      if (!g) { g = { key, items: [] }; groups.push(g); }
      g.items.push(p);
    });
    return `
    <section class="dept" id="dept-${d.id}" aria-labelledby="h-${d.id}">
      <header class="dept-head"><h2 id="h-${d.id}">${d.name}</h2><p>${d.blurb}</p></header>
      <div class="dept-body">${groups.map((g) => `
        <div class="sub">
          ${g.key ? `<h3 class="sub-title">${g.key} <span>${g.items.length}</span></h3>` : ""}
          <ul class="cards">${g.items.map(cardHTML).join("")}</ul>
        </div>`).join("")}
      </div>
    </section>`;
  }).join("");
}

/* ============ CART ============ */
function addToCart(id) {
  const p = findProduct(id);
  const size = $("size-" + id).value;
  const labelEl = $("label-" + id);
  const label = labelEl ? labelEl.value.trim() : "";
  const existing = cart.find((i) => i.id === id && i.size === size && i.label === label);
  if (existing) existing.qty += 1;
  else cart.push({ id, size, label, qty: 1 });
  if (labelEl) labelEl.value = "";
  saveCart();
  renderCart();
  showToast(`${p.name} (${size}) added to cart`);
}

function changeQty(index, delta) {
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty < 1) cart.splice(index, 1);
  saveCart();
  renderCart();
}

function cartTotal() {
  return cart.reduce((sum, i) => sum + findProduct(i.id).price * i.qty, 0);
}

function renderCart() {
  const count = cart.reduce((n, i) => n + i.qty, 0);
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = count;
    if (el.hasAttribute("data-hide-zero")) el.hidden = count === 0;
  });
  if (!$("cartList")) return;
  $("cartEmpty").hidden = cart.length > 0;
  $("cartTotalRow").hidden = cart.length === 0;
  $("orderForm").hidden = cart.length === 0;
  $("cartList").innerHTML = cart.map((item, idx) => {
    const p = findProduct(item.id);
    return `
      <li class="cart-item">
        <span class="name">${p.name}</span>
        <span class="line-price">${money(p.price * item.qty)}</span>
        <span class="sub">Size: ${esc(item.size)} &middot; ${money(p.price)} each${item.label ? ` &middot; Label: ${esc(item.label)}` : ""}</span>
        <div class="qty">
          <button type="button" data-qty="${idx}" data-delta="-1" aria-label="Decrease quantity of ${p.name}">&minus;</button>
          <span aria-live="polite">${item.qty}</span>
          <button type="button" data-qty="${idx}" data-delta="1" aria-label="Increase quantity of ${p.name}">+</button>
          <button type="button" class="remove" data-qty="${idx}" data-delta="-999">Remove</button>
        </div>
      </li>`;
  }).join("");
  $("cartTotal").textContent = money(cartTotal());
  if ($("calcItems")) $("calcItems").textContent = count;
  if ($("calcSubtotal")) $("calcSubtotal").textContent = money(cartTotal());
}

let toastTimer;
function showToast(msg) {
  const t = $("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ============ PAYMENT OPTIONS ============ */
function payRows(pairs) {
  const rows = pairs.filter((p) => p[1]);
  if (!rows.length) return '<p class="pay-note">Payment details are sent on WhatsApp when we confirm your order.</p>';
  return '<dl class="pay-list">' + rows.map((p) => `<div><dt>${p[0]}</dt><dd>${esc(p[1])}</dd></div>`).join("") + "</dl>";
}

function payHTML(method) {
  const m = SETTINGS.mpesa, a = SETTINGS.airtel, b = SETTINGS.bank, c = SETTINGS.card;
  switch (method) {
    case "M-Pesa":
      return payRows([["Paybill", m.paybill], ["Account number", m.account], ["Till number", m.till], ["Send money to", m.sendMoney], ["Name", m.name]])
        + '<p class="pay-note">After paying, send us the M-Pesa confirmation message on WhatsApp.</p>';
    case "Airtel Money":
      return payRows([["Airtel Money number", a.number], ["Name", a.name]])
        + '<p class="pay-note">After paying, send us the Airtel Money confirmation message on WhatsApp.</p>';
    case "Card":
      return c.link
        ? `<p class="pay-note">Pay securely by debit or credit card. The payment page opens in a new tab.</p><a class="btn btn-primary" href="${esc(c.link)}" target="_blank" rel="noopener">Pay by card</a>`
        : '<p class="pay-note">We send you a secure card payment link on WhatsApp once your order is confirmed. Never send card numbers in a chat.</p>';
    case "Bank transfer":
      return payRows([["Bank", b.bankName], ["Account name", b.accountName], ["Account number", b.accountNumber], ["Branch", b.branch]])
        + '<p class="pay-note">Use your name as the payment reference and send us the transfer receipt on WhatsApp.</p>';
    default:
      return `<p class="pay-note">${esc(SETTINGS.cod.note)}</p>`;
  }
}

function currentMethod() {
  const sel = document.querySelector('input[name="payMethod"]:checked');
  return sel ? sel.value : "M-Pesa";
}
function renderPayPanel() {
  if ($("payPanel")) $("payPanel").innerHTML = payHTML(currentMethod());
  if ($("calcMethod")) $("calcMethod").textContent = currentMethod();
}

/* ============ CHECKOUT (WhatsApp) ============ */
function submitOrder(e) {
  e.preventDefault();
  const name = $("custName").value.trim();
  const phone = $("custPhone").value.trim();
  const address = $("custAddress").value.trim();
  const notes = $("custNotes").value.trim();
  const method = currentMethod();
  const err = $("formError");

  if (!cart.length) {
    err.textContent = "Your cart is empty. Add an item before sending your order.";
    err.hidden = false;
    return;
  }
  if (!name || phone.replace(/\D/g, "").length < 9) {
    err.textContent = "Enter your name and a valid phone number so we can confirm your order.";
    err.hidden = false;
    return;
  }
  err.hidden = true;

  const lines = cart.map((i) => {
    const p = findProduct(i.id);
    return `- ${p.name}, size ${i.size}${i.label ? `, name label "${i.label}"` : ""} x ${i.qty} = ${money(p.price * i.qty)}`;
  });
  const message = [
    `New order for ${SETTINGS.shopName}`,
    "",
    ...lines,
    "",
    `Total: ${money(cartTotal())}`,
    `Payment method: ${method}`,
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    address ? `Delivery address or school: ${address}` : "",
    notes ? `Notes: ${notes}` : ""
  ].filter((l, idx, arr) => l !== "" || (arr[idx - 1] !== "" && idx !== arr.length - 1)).join("\n");

  window.open(`https://wa.me/${SETTINGS.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

/* ============ EVENTS ============ */
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-add], [data-qty]");
  if (!t) return;
  if (t.dataset.add) addToCart(Number(t.dataset.add));
  else if (t.dataset.qty) changeQty(Number(t.dataset.qty), Number(t.dataset.delta));
});
document.addEventListener("change", (e) => { if (e.target.name === "payMethod") renderPayPanel(); });
if ($("orderForm")) $("orderForm").addEventListener("submit", submitOrder);
if ($("clearCart")) $("clearCart").addEventListener("click", () => { cart = []; saveCart(); renderCart(); });

/* ============ THEME SWITCH (light / dark) ============ */
const THEME_KEY = "blessing-theme";
const systemQuery = window.matchMedia("(prefers-color-scheme: dark)");
function applyTheme(theme, save) {
  document.documentElement.dataset.theme = theme;
  const toDark = theme === "light";
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.setAttribute("aria-label", toDark ? "Switch to dark mode" : "Switch to light mode");
    btn.setAttribute("title", toDark ? "Switch to dark mode" : "Switch to light mode");
  });
  document.querySelectorAll(".theme-text").forEach((el) => { el.textContent = toDark ? "Dark mode" : "Light mode"; });
  if (save) { try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* storage unavailable */ } }
}
document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
  btn.addEventListener("click", () => applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true));
});
systemQuery.addEventListener("change", (e) => {
  let saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (err) { /* ignore */ }
  if (!saved) applyTheme(e.matches ? "dark" : "light", false);
});

/* ============ GLASS SIDEBAR ============ */
function setActivePage(name) {
  document.querySelectorAll(".sidebar [data-page]").forEach((a) => {
    if (a.dataset.page === name) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}
(function initSidebar() {
  const sidebar = $("sidebar");
  if (!sidebar) return;
  const scrim = $("sbScrim"), openBtn = $("navOpen"), pin = $("sbToggle");
  const isMobile = () => window.matchMedia("(max-width: 960px)").matches;
  function openDrawer() {
    sidebar.classList.add("open");
    scrim.hidden = false;
    openBtn.setAttribute("aria-expanded", "true");
    pin.setAttribute("aria-label", "Close menu");
    pin.removeAttribute("aria-expanded");
    pin.focus();
  }
  function closeDrawer() {
    sidebar.classList.remove("open");
    scrim.hidden = true;
    openBtn.setAttribute("aria-expanded", "false");
    pin.setAttribute("aria-label", sidebar.classList.contains("pinned") ? "Collapse menu" : "Pin menu open");
    pin.setAttribute("aria-expanded", String(sidebar.classList.contains("pinned")));
  }
  openBtn.addEventListener("click", openDrawer);
  scrim.addEventListener("click", closeDrawer);
  pin.addEventListener("click", () => {
    if (isMobile()) { closeDrawer(); openBtn.focus(); return; }
    const on = sidebar.classList.toggle("pinned");
    pin.setAttribute("aria-expanded", String(on));
    pin.setAttribute("aria-label", on ? "Collapse menu" : "Pin menu open");
  });
  sidebar.addEventListener("click", (e) => { if (isMobile() && e.target.closest("a")) closeDrawer(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sidebar.classList.contains("open")) { closeDrawer(); openBtn.focus(); }
  });
  document.querySelectorAll("[data-wa]").forEach((a) => { a.href = "https://wa.me/" + SETTINGS.whatsappNumber; });
  setActivePage($("departments") ? "order" : "home");
})();

/* ============ INIT ============ */
if ($("year")) $("year").textContent = new Date().getFullYear();
if ($("footPhone")) $("footPhone").textContent = SETTINGS.displayPhone;
renderDepartments();
renderCart();
renderPayPanel();
updateUserUI();
prefillCustomer();
applyTheme(document.documentElement.dataset.theme || (systemQuery.matches ? "dark" : "light"), false);