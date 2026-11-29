"use strict";
const MENU = [
  { id: 1, name: "Munch Burger", desc: "Beef patty, cheddar, pickles and house sauce.", price: 1500, cat: "Burgers", icon: "🍔", bg: "#FFE5B4" },
  { id: 2, name: "Crispy Chicken Burger", desc: "Buttermilk chicken, slaw and spicy mayo.", price: 900, cat: "Burgers", icon: "🍔", bg: "#FFD1DC" },
  { id: 3, name: "Margherita Pizza", desc: "Tomato, mozzarella and fresh basil.", price: 600, cat: "Pizza", icon: "🍕", bg: "#FFFACD" },
  { id: 4, name: "Pepperoni Pizza", desc: "Double pepperoni on a stone-baked base.", price: 1300, cat: "Pizza", icon: "🍕", bg: "#FFCCCB" },
  { id: 5, name: "Chicken Ramen", desc: "Rich broth, noodles, egg and spring onion.", price: 500, cat: "Noodles", icon: "🍜", bg: "#E0F7FA" },
  { id: 6, name: "Veggie Stir Fry", desc: "Wok-tossed noodles with seasonal vegetables.", price: 500, cat: "Noodles", icon: "🍜", bg: "#E8F5E9" },
  { id: 10, name: "French Fries", desc: "Crispy golden fries with a side of ketchup.", price: 300, cat: "Sides", icon: "🍟", bg: "#FFF8E1" },
  { id: 15, name: "Caesar Salad", desc: "Crisp romaine, parmesan, croutons and Caesar dressing.", price: 350, cat: "Salads", icon: "🥗", bg: "#DCEDC8" },
  { id: 7, name: "Chocolate Donuts", desc: "Three warm donuts dipped in dark chocolate.", price: 65, cat: "Sweets", icon: "🍩", bg: "#F3E5F5" },
  { id: 12, name: "Vanilla Ice Cream", desc: "Creamy vanilla ice cream in a waffle cone.", price: 250, cat: "Sweets", icon: "🍨", bg: "#FAFAFA" },
  { id: 13, name: "Strawberry Ice Cream", desc: "Creamy strawberry ice cream in a waffle cone.", price: 250, cat: "Sweets", icon: "🍦", bg: "#FCE4EC" },
  { id: 8, name: "Mango Smoothie", desc: "Ripe mango, yogurt and a squeeze of lime.", price: 850, cat: "Drinks", icon: "🥭", bg: "#FFF3E0" },
  { id: 9, name: "Fresh Lemonade", desc: "Cold-pressed lemons, mint and just enough sugar.", price: 450, cat: "Drinks", icon: "🍋", bg: "#F9FBE7" },
  { id: 11, name: "Iced Coffee", desc: "Chilled coffee with milk and ice cubes.", price: 500, cat: "Drinks", icon: "☕", bg: "#EFEBE9" },
  { id: 14, name: "Chocolate Milkshake", desc: "Rich chocolate milkshake topped with whipped cream.", price: 200.5, cat: "Drinks", icon: "🥛", bg: "#D7CCC8" }
];
const CAT_ICONS = { Burgers: "🍔", Pizza: "🍕", Noodles: "🍜", Sides: "🍟", Salads: "🥗", Sweets: "🍩", Drinks: "🥤" };
const RULES = {
  Burgers: { sizes: [["Single Patty", 0], ["Double Patty", 350], ["Combo (+Fries)", 250]], addons: [["Extra Cheddar", 100], ["Crispy Bacon", 150], ["Fried Egg", 80], ["Jalapeños", 60]] },
  Pizza: { sizes: [["Medium (10 in)", 0], ["Large (13 in)", 400], ["Family (16 in)", 750]], addons: [["Extra Mozzarella", 150], ["Stuffed Crust", 200], ["Mushrooms", 100], ["BBQ Drizzle", 70]] },
  Noodles: { sizes: [["Regular Bowl", 0], ["Large Bowl", 200]], addons: [["Soft Boiled Egg", 80], ["Extra Chicken", 180], ["Chili Oil", 50], ["Roasted Sesame", 40]] },
  Sides: { sizes: [["Regular", 0], ["Large", 120]], addons: [["Cheddar Sauce", 90], ["Peri-Peri Dust", 40], ["Garlic Mayo", 50]] },
  Salads: { sizes: [["Standard Bowl", 0], ["Mega Bowl", 180]], addons: [["Grilled Chicken", 200], ["Avocado Slices", 120], ["Extra Parmesan", 90]] },
  Sweets: { sizes: [["Regular", 0], ["Double Treat", 150]], addons: [["Hot Fudge", 70], ["Rainbow Sprinkles", 40], ["Whipped Cream", 60]] },
  Drinks: { sizes: [["Regular (350ml)", 0], ["Large (500ml)", 120], ["Jumbo (700ml)", 220]], addons: [["Less Ice", 0], ["Extra Mint / Lime", 40], ["Boba Pearls", 100]] }
};
const PROMOS = {
  MUNCHY10: { type: "percent", value: 0.1, label: "10% Off Subtotal" },
  NAKURU20: { type: "percent", value: 0.2, label: "20% Nakuru VIP Discount" },
  FREEDEL: { type: "freedel", value: 0, label: "Free Delivery Unlocked" }
};
const FREE_AT = 1500, DELIVERY = 150, PACKAGING = 50, VAT = 0.16;

const $ = s => document.querySelector(s);
const money = n => "KSh " + n.toLocaleString("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } };
// Demo-only hash: keeps passwords out of plain text but is NOT real security. Use a server for production.
const hash = s => { let h = 5381; for (const c of s) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0; return String(h); };

let cart = load("munchy_cart", {});
let activeCat = "All", promo = null, item = null, sizeIdx = 0, addons = new Set(), mQty = 1;
let afterAuth = "home", timer = null;

/* ---------- router ---------- */
function navigateTo(v) {
  document.querySelectorAll(".app-view").forEach(e => e.classList.remove("active"));
  $("#view-" + v)?.classList.add("active");
  const auth = v === "auth";
  $("#hdr").hidden = auth; $("#ftr").hidden = auth;
  document.querySelectorAll("nav button").forEach(b => b.classList.remove("on"));
  $("#nav-" + v)?.classList.add("on");
  if (v === "checkout") { renderCart(); payFields(); }
  if (v === "auth") authBanner();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
document.addEventListener("click", e => {
  const n = e.target.closest("[data-nav]");
  if (n) navigateTo(n.dataset.nav);
  if (e.target.closest("[data-guest]")) navigateTo(afterAuth = "home");
});
let toastT;
function toast(t) {
  const el = $("#toast"); el.textContent = t; el.classList.add("show");
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), 2600);
}

/* ---------- auth ---------- */
const getUser = () => load("munchy_user", null);
function syncUser() {
  const u = getUser();
  $("#userBadge").textContent = u && u.in ? "👋 Hi, " + u.name.split(" ")[0] : "👤 Sign In";
}
function setStatus(msg, type) { const s = $("#authStatus"); s.textContent = msg; s.className = "status " + type; }
function authBanner() {
  const u = getUser(), s = $("#authStatus");
  if (u && u.in) {
    s.className = "status ok"; s.textContent = "Signed in as " + u.name + " · ";
    const b = document.createElement("button");
    b.type = "button"; b.textContent = "Sign Out"; b.style.cssText = "text-decoration:underline;font-weight:900;background:none;color:inherit";
    b.onclick = () => { u.in = false; save("munchy_user", u); syncUser(); s.className = "status"; s.textContent = ""; };
    s.appendChild(b);
  } else s.className = "status";
}
$("#userBadge").onclick = () => navigateTo("auth");
function switchTab(login) {
  $("#authStatus").className = "status";
  $("#tabLogin").classList.toggle("active", login); $("#tabSignup").classList.toggle("active", !login);
  $("#loginForm").classList.toggle("active", login); $("#signupForm").classList.toggle("active", !login);
  $("#authTitle").textContent = login ? "Welcome Back!" : "Join the Munchy Club";
  $("#authSub").textContent = login ? "Log in to your Munchy kitchen account" : "Create your account for fast orders & rewards";
}
$("#tabLogin").onclick = () => switchTab(true);
$("#tabSignup").onclick = () => switchTab(false);
document.querySelectorAll(".toggle").forEach(b => b.onclick = () => {
  const i = document.getElementById(b.dataset.target), p = i.type === "password";
  i.type = p ? "text" : "password"; b.textContent = p ? "Hide" : "Show";
});
$("#signupPass").addEventListener("input", e => {
  const v = e.target.value; let s = 0;
  if (v.length >= 6) s += 35; if (v.length >= 8) s += 25;
  if (/[A-Z]/.test(v) || /[0-9]/.test(v)) s += 20; if (/[^A-Za-z0-9]/.test(v)) s += 20;
  const f = $("#meterFill"); f.style.width = s + "%"; f.style.background = s <= 35 ? "#ef4444" : s <= 60 ? "#f59e0b" : "#00B87C";
});
const enter = () => setTimeout(() => { navigateTo(afterAuth); afterAuth = "home"; }, 800);
$("#loginForm").addEventListener("submit", e => {
  e.preventDefault();
  const email = $("#loginEmail").value.trim().toLowerCase(), pass = $("#loginPass").value;
  if (!email || !pass) return setStatus("Please enter your email and password.", "error");
  const u = getUser();
  if (!u || u.email !== email) return setStatus("No account found for that email. Please sign up.", "error");
  if (u.pass !== hash(pass)) return setStatus("Incorrect password for this account.", "error");
  u.in = true; save("munchy_user", u); syncUser();
  setStatus("Welcome back, " + u.name + "! Entering Munchy...", "ok"); enter();
});
$("#signupForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#signupName").value.trim(), email = $("#signupEmail").value.trim().toLowerCase();
  const phone = $("#signupPhone").value.trim(), pass = $("#signupPass").value;
  if (!name || !email || !pass) return setStatus("Please fill in your name, email and password.", "error");
  if (!/^\S+@\S+\.\S+$/.test(email)) return setStatus("Please enter a valid email address.", "error");
  if (pass.length < 6) return setStatus("Password must be at least 6 characters.", "error");
  save("munchy_user", { name, email, phone, pass: hash(pass), in: true }); syncUser();
  setStatus("Account created for " + name + "! Opening Munchy...", "ok"); enter();
});

/* ---------- menu ---------- */
function renderFilters() {
  $("#filters").innerHTML = ["All", ...new Set(MENU.map(m => m.cat))].map(c =>
    `<button type="button" class="chip" aria-pressed="${c === activeCat}" data-cat="${c}">${c === "All" ? "🍽️ All Categories" : CAT_ICONS[c] + " " + c}</button>`).join("");
}
function renderMenu() {
  const cats = activeCat === "All" ? [...new Set(MENU.map(m => m.cat))] : [activeCat];
  $("#categoryContainer").innerHTML = cats.map(cat => {
    const list = MENU.filter(m => m.cat === cat);
    return `<article class="catcard"><div class="cathead"><h3>${CAT_ICONS[cat]} ${cat}</h3><span class="count">${list.length} ${list.length === 1 ? "item" : "items"}</span></div><div class="grid">` +
      list.map(m => `<div class="card"><div class="thumb" style="background:${m.bg}" aria-hidden="true">${m.icon}</div><div class="b"><h4>${m.name}</h4><p>${m.desc}</p>
      <div class="row"><span class="price">${money(m.price)}</span><span><button type="button" class="btn alt" data-quick="${m.id}" aria-label="Quick add ${m.name}">+1</button> <button type="button" class="btn" data-custom="${m.id}">Customize</button></span></div></div></div>`).join("") + `</div></article>`;
  }).join("");
}
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("[data-cat]"); if (!b) return;
  activeCat = b.dataset.cat; renderFilters(); renderMenu();
});
$("#categoryContainer").addEventListener("click", e => {
  const c = e.target.closest("[data-custom]"); if (c) return openModal(+c.dataset.custom);
  const q = e.target.closest("[data-quick]");
  if (q) {
    const m = MENU.find(x => x.id === +q.dataset.quick), size = RULES[m.cat].sizes[0][0];
    addToCart(m, size, [], "", m.price, 1); toast("Added " + m.name + " (" + size + ") to cart!");
  }
});

/* ---------- customizer ---------- */
const rules = () => RULES[item.cat];
function unitPrice() {
  const r = rules(); let t = item.price + r.sizes[sizeIdx][1];
  addons.forEach(i => t += r.addons[i][1]); return t;
}
function modalPrice() { $("#modalTotal").textContent = money(unitPrice() * mQty); }
function modalOptions() {
  const r = rules();
  $("#sizeOptions").innerHTML = r.sizes.map((s, i) => `<button type="button" class="size ${i === sizeIdx ? "sel" : ""}" data-size="${i}">${s[0]}<small>${s[1] ? "+" + money(s[1]) : "Included"}</small></button>`).join("");
  $("#addonOptions").innerHTML = r.addons.map((a, i) => `<label class="addon"><span>${a[0]} <small>${a[1] ? "+" + money(a[1]) : "Free"}</small></span><input type="checkbox" data-addon="${i}" ${addons.has(i) ? "checked" : ""}></label>`).join("");
}
function openModal(id) {
  item = MENU.find(m => m.id === id); sizeIdx = 0; addons = new Set(); mQty = 1;
  $("#modalIcon").textContent = item.icon; $("#modalIcon").style.background = item.bg;
  $("#modalTitle").textContent = item.name; $("#modalBasePrice").textContent = money(item.price);
  $("#modalDesc").textContent = item.desc; $("#kitchenNote").value = ""; $("#modalQty").textContent = 1;
  modalOptions(); modalPrice(); $("#customModal").hidden = false;
}
$("#sizeOptions").addEventListener("click", e => {
  const b = e.target.closest("[data-size]"); if (!b) return;
  sizeIdx = +b.dataset.size; modalOptions(); modalPrice();
});
$("#addonOptions").addEventListener("change", e => {
  const i = +e.target.dataset.addon; if (Number.isNaN(i)) return;
  e.target.checked ? addons.add(i) : addons.delete(i); modalPrice();
});
$("#modalDec").onclick = () => { if (mQty > 1) { mQty--; $("#modalQty").textContent = mQty; modalPrice(); } };
$("#modalInc").onclick = () => { mQty++; $("#modalQty").textContent = mQty; modalPrice(); };
$("#confirmCustomAdd").onclick = () => {
  const r = rules();
  addToCart(item, r.sizes[sizeIdx][0], [...addons].sort().map(i => r.addons[i][0]), $("#kitchenNote").value.trim(), unitPrice(), mQty);
  $("#customModal").hidden = true; toast("Added customized " + item.name + " to cart!");
};
$("#closeModal").onclick = () => $("#customModal").hidden = true;
$("#customModal").addEventListener("click", e => { if (e.target.id === "customModal") e.target.hidden = true; });
document.addEventListener("keydown", e => { if (e.key === "Escape") { $("#customModal").hidden = true; $("#receiptModal").hidden = true; } });

/* ---------- cart ---------- */
function saveCart() {
  save("munchy_cart", cart);
  $("#count").textContent = Object.values(cart).reduce((s, i) => s + i.qty, 0);
}
function addToCart(m, size, adds, note, unit, qty) {
  const key = [m.id, size, adds.join(","), note].join("|");
  if (cart[key]) cart[key].qty += qty;
  else cart[key] = { id: m.id, name: m.name, size, addons: adds, note, unit, qty };
  saveCart(); renderCart();
}
function totals() {
  const entries = Object.entries(cart), count = entries.reduce((s, [, e]) => s + e.qty, 0);
  const subtotal = entries.reduce((s, [, e]) => s + e.unit * e.qty, 0), has = count > 0;
  const discount = has && promo && promo.type === "percent" ? subtotal * promo.value : 0;
  const net = Math.max(0, subtotal - discount), packaging = has ? PACKAGING : 0;
  const free = has && (net >= FREE_AT || (promo && promo.type === "freedel"));
  const delivery = has && !free ? DELIVERY : 0, tax = net * VAT;
  return { entries, count, subtotal, discount, net, packaging, delivery, tax, free, has, grand: net + packaging + delivery + tax };
}
function renderCart() {
  const t = totals();
  $("#items").innerHTML = t.entries.length ? t.entries.map(([k, e]) => `<div class="li"><div><b>${esc(e.name)}</b><div class="cu">${esc([e.size, ...e.addons].join(" • "))}</div>${e.note ? `<div class="nt">“${esc(e.note)}”</div>` : ""}<small>${money(e.unit)} each · ${money(e.unit * e.qty)}</small></div>
    <div class="q"><button type="button" data-dec="${encodeURIComponent(k)}" aria-label="Fewer">−</button>${e.qty}<button type="button" data-inc="${encodeURIComponent(k)}" aria-label="More">+</button></div></div>`).join("")
    : `<div class="empty">Your cart is empty. Head to the menu to add tasty food!</div>`;
  $("#calcCount").textContent = t.count; $("#subtotal").textContent = money(t.subtotal);
  $("#discountRow").hidden = t.discount <= 0; $("#discount").textContent = "-" + money(t.discount);
  $("#packaging").textContent = money(t.packaging);
  $("#delivery").textContent = t.has && t.free ? "FREE" : money(t.delivery);
  $("#tax").textContent = money(t.tax); $("#total").textContent = money(t.grand);
  const b = $("#deliveryBanner"); b.classList.toggle("on", t.has && t.free);
  b.innerHTML = t.has && t.free ? "🎉 You unlocked <strong>FREE Delivery!</strong>" : `Add <strong>${money(t.has ? FREE_AT - t.net : FREE_AT)}</strong> more for <strong>FREE delivery!</strong>`;
}
$("#items").addEventListener("click", e => {
  const inc = e.target.dataset.inc, dec = e.target.dataset.dec;
  if (inc) { const k = decodeURIComponent(inc); if (cart[k]) cart[k].qty++; }
  if (dec) { const k = decodeURIComponent(dec); if (cart[k] && --cart[k].qty <= 0) delete cart[k]; }
  if (inc || dec) { saveCart(); renderCart(); }
});
$("#clearCartBtn").onclick = () => { cart = {}; saveCart(); renderCart(); toast("Cart cleared."); };

/* ---------- promo ---------- */
function promoBadge() {
  const h = $("#activePromoBadge");
  h.innerHTML = promo ? `<span class="ptag">🎟️ ${promo.code}: ${promo.label} <button type="button" id="rmPromo" aria-label="Remove promo">×</button></span>` : "";
  if (promo) $("#rmPromo").onclick = () => { promo = null; $("#promoInput").value = ""; promoBadge(); renderCart(); toast("Promo code removed."); };
}
$("#applyPromoBtn").onclick = () => {
  const code = $("#promoInput").value.trim().toUpperCase();
  if (!code) return toast("Enter a promo code first.");
  if (!PROMOS[code]) return toast("Invalid code. Try MUNCHY10, NAKURU20 or FREEDEL.");
  promo = { code, ...PROMOS[code] }; promoBadge(); renderCart(); toast("Promo " + code + " applied!");
};

/* ---------- payment & order ---------- */
function payFields() {
  const phone = esc(getUser()?.phone || ""), m = $("#payment").value, x = $("#paymentExtra");
  x.innerHTML = m === "mpesa" ? `<input type="tel" id="payInput" value="${phone}" placeholder="M-Pesa / Airtel number (e.g. 0712345678)" aria-label="Mobile money number">`
    : m === "card" ? `<input type="text" id="payInput" inputmode="numeric" autocomplete="cc-number" placeholder="Card number" aria-label="Card number">`
    : m === "bank" ? `<input type="text" id="payInput" placeholder="Account / PesaLink reference" aria-label="Bank reference">`
    : m === "wallet" ? `<p class="hint">⚡ An instant prompt will open on your device.</p>`
    : `<p class="hint">💵 Please have cash ready for your Munchy rider.</p>`;
}
$("#payment").addEventListener("change", payFields);
const PAY_NAMES = { mpesa: "M-Pesa / Airtel Money", card: "Credit / Debit Card", cash: "Cash on Delivery", wallet: "Apple Pay / Google Pay", bank: "Bank Transfer" };
function receipt(o) {
  $("#receiptOrderNum").textContent = "#MCH-" + Math.floor(1000 + Math.random() * 9000);
  $("#receiptAddr").textContent = "Drop-off: " + o.address;
  $("#receiptDetails").innerHTML = `<div><b>Customer:</b> ${esc(o.customer)}</div><div><b>Payment:</b> ${o.pay}</div><div><b>Items:</b> ${esc(o.items)}</div><div style="font-weight:900;color:var(--primary-dark)">Total: ${money(o.total)}</div>`;
  const steps = ["step1", "step2", "step3", "step4"].map(id => document.getElementById(id));
  const total = 25 * 60; let left = total;
  const tick = () => {
    const el = total - left;
    steps.forEach((s, i) => {
      s.classList.remove("done", "active");
      const stage = el < 10 ? 1 : el < 25 ? 2 : left > 0 ? 3 : 4;
      if (i < stage) s.classList.add("done"); else if (i === stage) s.classList.add("active");
    });
    if (left === 0) steps[3].classList.replace("active", "done");
    $("#etaCountdown").textContent = String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0");
    if (left > 0) left--; else clearInterval(timer);
  };
  clearInterval(timer); tick(); timer = setInterval(tick, 1000);
  $("#receiptModal").hidden = false;
}
$("#closeReceipt").onclick = () => $("#receiptModal").hidden = true;
$("#doneReceiptBtn").onclick = () => { $("#receiptModal").hidden = true; navigateTo("menu"); };
$("#checkout").onclick = () => {
  const t = totals();
  if (!t.has) return toast("Add something to your cart first!");
  const u = getUser();
  if (!u || !u.in) { toast("Please log in or sign up to complete your order!"); afterAuth = "checkout"; return setTimeout(() => navigateTo("auth"), 950); }
  const addr = $("#deliveryAddress").value.trim();
  if (!addr) { toast("Please enter your delivery location first."); return $("#deliveryAddress").focus(); }
  const pi = $("#payInput");
  if (pi && !pi.value.trim()) { toast("Please enter your payment details."); return pi.focus(); }
  const method = $("#payment").value;
  receipt({ customer: u.name, address: addr, pay: PAY_NAMES[method], items: t.entries.map(([, e]) => `${e.qty}x ${e.name} (${e.size})`).join(", "), total: t.grand });
  cart = {}; promo = null; $("#promoInput").value = ""; promoBadge(); saveCart(); renderCart();
};

/* ---------- boot ---------- */
syncUser(); saveCart(); renderFilters(); renderMenu(); renderCart(); payFields();
navigateTo(getUser()?.in ? "home" : "auth");