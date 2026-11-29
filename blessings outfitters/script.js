const PRODUCTS = [
  { id: "shirt-white", name: "White School Shirt (2-Pack)", cat: "Uniforms", price: 1100, icon: "👔", swatch: "#2a4170", desc: "Easy-iron polycotton short-sleeve shirts.", sizes: ["Age 4–6", "Age 7–9", "Age 10–12", "Age 13–15", "Adult S/M"] },
  { id: "trouser-grey", name: "Charcoal Grey Trousers", cat: "Uniforms", price: 1350, icon: "👖", swatch: "#334155", desc: "Durable pleated school trousers with reinforced knees.", sizes: ["24\"", "26\"", "28\"", "30\"", "32\"", "34\""] },
  { id: "tunic-navy", name: "Navy Pleated Tunic Dress", cat: "Uniforms", price: 1450, icon: "👗", swatch: "#1e3a8a", desc: "Classic box-pleat uniform dress with side zip.", sizes: ["Age 4–6", "Age 7–9", "Age 10–12", "Age 13–15"] },
  { id: "sweater-knit", name: "V-Neck Knitted Pullover", cat: "Uniforms", price: 1200, icon: "🧥", swatch: "#1d4ed8", desc: "Warm acrylic-wool blend school sweater.", sizes: ["XS", "S", "M", "L", "XL"] },
  { id: "pe-kit", name: "Games & P.E. Tracksuit Set", cat: "Sportswear", price: 1850, icon: "🏃", swatch: "#0f766e", desc: "Breathable cotton t-shirt and elasticated track pants.", sizes: ["Age 5–7", "Age 8–10", "Age 11–13", "Age 14–16"] },
  { id: "pe-shorts", name: "Navy Games Shorts & Tee", cat: "Sportswear", price: 950, icon: "🩳", swatch: "#115e59", desc: "Lightweight quick-dry athletic shorts and crew tee.", sizes: ["Age 5–7", "Age 8–10", "Age 11–13", "Age 14–16"] },
  { id: "shoes-leather", name: "Black Leather Lace-Up Shoes", cat: "Shoes", price: 2400, icon: "👞", swatch: "#1e293b", desc: "Scuff-resistant genuine leather with cushioned sole.", sizes: ["EU 28", "EU 30", "EU 32", "EU 34", "EU 36", "EU 38", "EU 40"] },
  { id: "shoes-maryjane", name: "Girls Strap School Shoes", cat: "Shoes", price: 2200, icon: "🥿", swatch: "#312e81", desc: "Sturdy velcro strap leather shoes for everyday wear.", sizes: ["EU 26", "EU 28", "EU 30", "EU 32", "EU 34", "EU 36"] },
  { id: "backpack-heavy", name: "Padded Ergonomic Backpack", cat: "Bags", price: 1950, icon: "🎒", swatch: "#4338ca", desc: "Water-resistant school bag with bottle pockets.", sizes: ["Medium (Primary)", "Large (Secondary)"] },
  { id: "book-bag", name: "Reinforced Nursery Book Satchel", cat: "Bags", price: 1150, icon: "💼", swatch: "#3730a3", desc: "Lightweight reflective satchel for early learners.", sizes: ["Standard"] },
  { id: "socks-pack", name: "Cotton Knee-High Socks (3 Pairs)", cat: "Accessories", price: 450, icon: "🧦", swatch: "#475569", desc: "Soft combed cotton socks that stay up all day.", sizes: ["4–6 Yrs", "7–10 Yrs", "11–14 Yrs"] },
  { id: "name-tapes", name: "Woven Sew-On Name Labels (36 pcs)", cat: "Accessories", price: 500, icon: "🏷️", swatch: "#92400e", desc: "Custom woven name tapes for uniforms and sportswear.", sizes: ["Standard Pack"] }
];

const CATEGORY_ICONS = {
  Uniforms: "👔",
  Sportswear: "🏃",
  Shoes: "👞",
  Bags: "🎒",
  Accessories: "🧦"
};

const WHATSAPP_NUMBER = "254728653927";
const STORAGE_KEY = "blessing_outfitters_cart_v3";
const FREE_DELIVERY_THRESHOLD = 5000;
const DELIVERY_FEE = 250;
const PACKAGING_FEE = 100;
const BULK_DISCOUNT_THRESHOLD = 10000;
const BULK_DISCOUNT_RATE = 0.05;
const VAT_RATE = 0.16;

let cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
let activeCategory = "All";
let searchQuery = "";

const $ = s => document.querySelector(s);
const formatKsh = n => "KSh " + Math.round(Number(n)).toLocaleString("en-KE");

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  updateHeaderBadge();
}

function updateHeaderBadge() {
  const badge = $("#cartCount");
  if (!badge) return;
  const totalCount = Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = totalCount;
}

function renderFilters() {
  const filtersEl = $("#filters");
  if (!filtersEl) return;
  const categories = ["All", ...new Set(PRODUCTS.map(p => p.cat))];
  filtersEl.innerHTML = categories
    .map(cat => `<button class="chip" type="button" aria-pressed="${cat === activeCategory}" data-cat="${cat}">${cat === "All" ? "All Departments" : (CATEGORY_ICONS[cat] || "") + " " + cat}</button>`)
    .join("");
}

function renderProducts() {
  const container = $("#categoryContainer");
  if (!container) return;

  const q = searchQuery.trim().toLowerCase();
  const filtered = PRODUCTS.filter(p => {
    const matchCat = activeCategory === "All" || p.cat === activeCategory;
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const emptyMsg = $("#emptyMsg");
  if (emptyMsg) emptyMsg.hidden = filtered.length > 0;

  const visibleCategories = [...new Set(filtered.map(p => p.cat))];

  container.innerHTML = visibleCategories.map(cat => {
    const catItems = filtered.filter(p => p.cat === cat);
    return `
      <article class="cat-card" aria-label="${cat} department">
        <div class="cat-card-head">
          <h2><span aria-hidden="true">${CATEGORY_ICONS[cat] || "👕"}</span> ${cat}</h2>
          <span class="cat-badge">${catItems.length} ${catItems.length === 1 ? "item" : "items"}</span>
        </div>
        <div class="grid">
          ${catItems.map(p => `
            <div class="card">
              <div class="card-art" style="--swatch:${p.swatch}" aria-hidden="true">${p.icon}</div>
              <div class="card-body">
                <h3>${p.name}</h3>
                <p class="meta">${p.desc}</p>
                <div class="price">${formatKsh(p.price)}</div>
                <div class="card-actions">
                  <select aria-label="Select size for ${p.name}" id="size-${p.id}">
                    ${p.sizes.map(sz => `<option value="${sz}">${sz}</option>`).join("")}
                  </select>
                  <button class="add" type="button" data-add="${p.id}">+ Add</button>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </article>
    `;
  }).join("");
}

function getCartCalculations() {
  const entries = Object.values(cart);
  let subtotal = 0;
  let totalCount = 0;

  entries.forEach(item => {
    subtotal += item.price * item.qty;
    totalCount += item.qty;
  });

  const hasItems = totalCount > 0;
  const packaging = hasItems ? PACKAGING_FEE : 0;
  const delivery = !hasItems ? 0 : (subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE);
  const discount = subtotal >= BULK_DISCOUNT_THRESHOLD ? Math.round(subtotal * BULK_DISCOUNT_RATE) : 0;
  const taxable = Math.max(0, subtotal - discount);
  const vat = Math.round((taxable * VAT_RATE) / (1 + VAT_RATE));
  const grandTotal = taxable + packaging + delivery;

  return { entries, subtotal, totalCount, hasItems, packaging, delivery, discount, vat, grandTotal };
}

function renderCart() {
  const listEl = $("#cartList");
  if (!listEl) return;

  const calc = getCartCalculations();

  $("#cartEmpty").hidden = calc.hasItems;
  listEl.innerHTML = calc.entries.map(item => {
    const lineTotal = item.price * item.qty;
    return `
      <li class="cart-item">
        <div>
          <div class="name">${item.name}</div>
          <div class="sub">Size: ${item.size} &bull; ${formatKsh(item.price)} each</div>
        </div>
        <div class="line-price">${formatKsh(lineTotal)}</div>
        <div class="qty">
          <button type="button" data-dec="${encodeURIComponent(item.key)}" aria-label="Decrease quantity">-</button>
          <span>${item.qty}</span>
          <button type="button" data-inc="${encodeURIComponent(item.key)}" aria-label="Increase quantity">+</button>
          <button type="button" class="remove" data-remove="${encodeURIComponent(item.key)}">Remove</button>
        </div>
      </li>
    `;
  }).join("");

  $("#calcQty").textContent = calc.totalCount;
  $("#calcItemsSum").textContent = formatKsh(calc.subtotal);
  $("#calcPackaging").textContent = formatKsh(calc.packaging);
  $("#calcDelivery").textContent = calc.hasItems && calc.delivery === 0 ? "FREE (KSh 0)" : formatKsh(calc.delivery);
  $("#calcVat").textContent = formatKsh(calc.vat);

  const discountRow = $("#discountRow");
  if (calc.discount > 0) {
    discountRow.hidden = false;
    $("#calcDiscount").textContent = "- " + formatKsh(calc.discount);
  } else {
    discountRow.hidden = true;
  }

  $("#cartTotal").textContent = formatKsh(calc.grandTotal);
  if ($("#btnTotalBadge")) {
    $("#btnTotalBadge").textContent = formatKsh(calc.grandTotal);
  }

  const banner = $("#deliveryBanner");
  if (banner) {
    if (!calc.hasItems) {
      banner.classList.remove("unlocked");
      banner.innerHTML = `Add <strong>${formatKsh(FREE_DELIVERY_THRESHOLD)}</strong> to unlock <strong>FREE delivery</strong>!`;
    } else if (calc.subtotal >= FREE_DELIVERY_THRESHOLD) {
      banner.classList.add("unlocked");
      banner.innerHTML = `🎉 You unlocked <strong>FREE Delivery</strong>!`;
    } else {
      const remaining = FREE_DELIVERY_THRESHOLD - calc.subtotal;
      banner.classList.remove("unlocked");
      banner.innerHTML = `Add <strong>${formatKsh(remaining)}</strong> more for <strong>FREE delivery</strong>!`;
    }
  }
}

function updatePaymentDetailsBox() {
  const box = $("#payDetailsBox");
  const selected = document.querySelector('input[name="payMethod"]:checked');
  if (!box || !selected) return;

  document.querySelectorAll(".pay-option").forEach(lbl => {
    lbl.classList.toggle("selected", lbl.querySelector("input").checked);
  });

  const method = selected.value;
  if (method === "mpesa") {
    box.innerHTML = `
      <strong>📱 M-Pesa Payment Details</strong>
      <p>Enter the Safaricom number to receive the M-Pesa prompt once stock is confirmed.</p>
      <input type="tel" id="payRefInput" placeholder="M-Pesa Phone Number (e.g. 0728 653 927)">
    `;
  } else if (method === "airtel") {
    box.innerHTML = `
      <strong>📲 Airtel Money Payment Details</strong>
      <p>Enter your Airtel Money number to receive payment instructions in KSh.</p>
      <input type="tel" id="payRefInput" placeholder="Airtel Phone Number (e.g. 0733 000 000)">
    `;
  } else if (method === "card") {
    box.innerHTML = `
      <strong>💳 Card Billing Details</strong>
      <p>A secure Visa / Mastercard payment link in <strong>KSh</strong> will be sent to your phone.</p>
      <input type="text" id="payRefInput" placeholder="Cardholder Name (Optional)">
    `;
  } else if (method === "bank") {
    box.innerHTML = `
      <strong>🏦 Bank Transfer / PesaLink Details</strong>
      <p>Bank: <strong>KCB Bank Kenya</strong> &bull; Account: <strong>Blessing Outfitters</strong>.</p>
      <input type="text" id="payRefInput" placeholder="Sender Account Name for Verification">
    `;
  } else {
    box.innerHTML = `
      <strong>💵 Cash on Delivery Details</strong>
      <p>Pay the exact total in <strong>KSh</strong> cash or M-Pesa upon delivery to your home or school.</p>
    `;
  }
}

function showToast(msg) {
  const t = $("#toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove("show"), 2400);
}

if ($("#filters")) {
  $("#filters").addEventListener("click", e => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderFilters();
    renderProducts();
  });
}

if ($("#search")) {
  $("#search").addEventListener("input", e => {
    searchQuery = e.target.value;
    renderProducts();
  });
}

if ($("#categoryContainer")) {
  $("#categoryContainer").addEventListener("click", e => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    const prod = PRODUCTS.find(p => p.id === btn.dataset.add);
    const size = $(`#size-${prod.id}`).value;
    const key = `${prod.id}__${size}`;

    if (cart[key]) {
      cart[key].qty++;
    } else {
      cart[key] = { key, id: prod.id, name: prod.name, price: prod.price, size, qty: 1 };
    }
    saveCart();
    renderCart();
    showToast(`Added ${prod.name} (${size}) • Total: ${formatKsh(getCartCalculations().grandTotal)}`);
  });
}

if ($("#cartList")) {
  $("#cartList").addEventListener("click", e => {
    const inc = e.target.dataset.inc ? decodeURIComponent(e.target.dataset.inc) : null;
    const dec = e.target.dataset.dec ? decodeURIComponent(e.target.dataset.dec) : null;
    const rem = e.target.dataset.remove ? decodeURIComponent(e.target.dataset.remove) : null;

    if (inc && cart[inc]) cart[inc].qty++;
    if (dec && cart[dec]) {
      cart[dec].qty--;
      if (cart[dec].qty <= 0) delete cart[dec];
    }
    if (rem && cart[rem]) {
      delete cart[rem];
    }
    saveCart();
    renderCart();
  });
}

if ($("#clearCart")) {
  $("#clearCart").addEventListener("click", () => {
    cart = {};
    saveCart();
    renderCart();
    showToast("Cart & calculator cleared");
  });
}

if ($("#paymentMethods")) {
  $("#paymentMethods").addEventListener("change", updatePaymentDetailsBox);
}

if ($("#orderForm")) {
  $("#orderForm").addEventListener("submit", e => {
    e.preventDefault();
    const errorEl = $("#formError");
    const calc = getCartCalculations();

    if (!calc.hasItems) {
      errorEl.textContent = "Your cart is empty. Pick at least one uniform item before sending your order.";
      errorEl.hidden = false;
      return;
    }

    const name = $("#custName").value.trim();
    const phone = $("#custPhone").value.trim();
    const address = $("#custAddress").value.trim();
    const notes = $("#custNotes")?.value.trim();

    if (!name || !phone) {
      errorEl.textContent = "Please enter your full name and contact phone number.";
      errorEl.hidden = false;
      return;
    }
    errorEl.hidden = true;

    const payMethodVal = document.querySelector('input[name="payMethod"]:checked')?.value || "mpesa";
    const payLabels = {
      mpesa: "M-Pesa Express",
      airtel: "Airtel Money",
      card: "Debit / Credit Card",
      bank: "Bank Transfer / PesaLink",
      cod: "Cash on Delivery"
    };
    const payRef = $("#payRefInput")?.value.trim();

    const itemLines = calc.entries.map((item, i) => {
      return `${i + 1}. ${item.name} (${item.size}) x${item.qty} - ${formatKsh(item.price * item.qty)}`;
    });

    const message = [
      `Hello Blessing Outfitters! I'd like to place a school uniform order:`,
      ``,
      ...itemLines,
      ``,
      `*Picked Items Subtotal:* ${formatKsh(calc.subtotal)}`,
      `*Packaging & Tagging:* ${formatKsh(calc.packaging)}`,
      `*Delivery:* ${calc.delivery === 0 ? "FREE" : formatKsh(calc.delivery)}`,
      calc.discount > 0 ? `*Bulk Discount (5%):* -${formatKsh(calc.discount)}` : null,
      `*Total Sum to Pay:* ${formatKsh(calc.grandTotal)}`,
      ``,
      `*Payment Method:* ${payLabels[payMethodVal]}${payRef ? ` (${payRef})` : ""}`,
      `*Customer Name:* ${name}`,
      `*Phone:* ${phone}`,
      address ? `*Delivery / School:* ${address}` : null,
      notes ? `*Notes:* ${notes}` : null
    ].filter(Boolean).join("\n");

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener");
  });
}

if ($("#year")) $("#year").textContent = new Date().getFullYear();
updateHeaderBadge();
renderFilters();
renderProducts();
renderCart();
updatePaymentDetailsBox();
