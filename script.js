// Default products - these can be edited in admin panel and changes are saved to localStorage
const defaultProducts = [
  { id: 1, name: "LUMINOUS INVERTRES BATTARES 135AH - 800VA", category:"luminous", price:19000, description:"capacity: 135ah(48 MONTHS) - 800va.", image:"shopping.webp"},
  { id: 2, name: "LUMINOUS INVERTRES BATTARES 150AH - 900VA", category:"luminous", price:19000, description:"capacity: 150ah(60 MONTHS) - 900va.", image:"LUMINOUS-INVERLAST-ILTT-18000N-1.jpg"},
  { id: 3, name: "LUMINOUS INVERTRES BATTARES 160AH - 900VA", category:"luminous", price:19000, description:"capacity: 160ah(66 MONTHS) - 900va.", image:"61ozuWj0WcL._SL1500_.jpg"},
  { id: 4, name: "LUMINOUS INVERTRES BATTARES 160AH - 1050VA", category:"luminous", price:19000, description:"capacity: 160ah(66 MONTHS) - 1050va.", image:"Eco-watt-neo-1050-ILTT20060.jpeg"},
  { id: 5, name: "LUMINOUS INVERTRES BATTARES 200AH - 1050VA", category:"luminous", price:19000, description:"capacity: 200ah(48 MONTHS) - 1050va.", image:"200ah.webp"},
  { id: 6, name: "LUMINOUS INVERTRES BATTARES 200AH - 1050VA", category:"luminous", price:19000, description:"capacity: 200ah(60 MONTHS) - 1050va.", image:"Eco-watt-neo-1050-ILTT25060 - Copy.jpeg"},
  { id: 7, name: "LUMINOUS INVERTRES BATTARES 200AH - 1050VA", category:"luminous", price:19000, description:"capacity: 200ah(66 MONTHS) - 1050va.", image:"346_Luminous_Ultra Charge_UCTT-25066-200AH.png"},
  { id: 8, name: "EXIDE INVERTRES BATTARES 150AH - 900VA", category:"luminous", price:19000, description:"capacity: 150ah(48 months) - 900va.", image:"690f1d93e84dd912ac82198f.jpg"},
  { id: 9, name: "EXIDE INVERTRES BATTARES 150AH - 900VA", category:"luminous", price:19000, description:"capacity: 150ah(60 months) - 900va.", image:"610t5YvRO+L._SL1500_.jpg"},
  { id: 10, name: "EXIDE INVERTRES BATTARES 200AH - 1125VA", category:"luminous", price:19000, description:"capacity: 200ah(48 months) - 1125va.", image:"690f1d93e84dd912ac82198f.jpg"},
  { id: 11, name: "EXIDE INVERTRES BATTARES 200AH - 1125VA", category:"luminous", price:19000, description:"capacity: 200ah(60 months) - 1125va.", image:"71T0e20eSOL._SX679_.jpg"},
  { id: 12, name: "EXIDE EL INVERTRES BATTARES 150AH - 900VA", category:"luminous", price:19000, description:"capacity: 150ah(36 months) - 900va.", image:"WhatsApp Image 2026-05-16 at 2.46.02 PM.jpeg"},
  { id: 13, name: "EXIDE EL INVERTRES BATTARES 150AH - 900VA", category:"luminous", price:19000, description:"capacity: 150ah(48 months) - 900va.", image:"WhatsApp Image 2026-05-16 at 2.46.01 PM (1).jpeg"},
  { id: 14, name: "EXIDE EL INVERTRES BATTARES 200AH - 900VA", category:"luminous", price:19000, description:"capacity: 2000ah(48 months) - 1125va.", image:"WhatsApp Image 2026-05-16 at 2.46.00 PM.jpeg"},
  { id: 15, name: "EXIDE EL INVERTRES BATTARES 200AH - 900VA", category:"luminous", price:19000, description:"capacity: 200ah(72 months) - 1125va.", image:"WhatsApp Image 2026-05-16 at 2.46.01 PM.jpeg"},
  { id: 16, name: "AMARON INVERTRES BATTARES 130AH - 750VA", category:"luminous", price:19000, description:"capacity: 130ah(36 months) - 750va.", image:"WhatsApp Image 2026-05-16 at 3.38.59 PM (1).jpeg"},
  { id: 17, name: "AMARON INVERTRES BATTARES 150AH - 950VA", category:"luminous", price:19000, description:"capacity: 150ah'S'(54 months) - 950va.", image:"56-hb1250a-pure-sine-wave-inverter-with-am150tt54-15-amaron-original-imahbbhgmysxsrus.webp"},
  { id: 18, name: "AMARON INVERTRES BATTARES 150AH - 950VA", category:"luminous", price:19000, description:"capacity: 150ah(42 MONTHS) - 950va.", image:"WhatsApp Image 2026-05-16 at 3.38.59 PM.jpeg"},
  { id: 19, name: "AMARON INVERTRES BATTARES 150AH - 950VA", category:"luminous", price:19000, description:"capacity: 150ah(54 MONTHS) - 950va.", image:"56-hb1250a-pure-sine-wave-inverter-with-am150tt54-15-amaron-original-imahbbhgmysxsrus.webp"},
  { id: 20, name: "AMARON INVERTRES BATTARES 200AH - 950VA", category:"luminous", price:19000, description:"capacity: 200ah(42 MONTHS) - 900va.", image:"WhatsApp Image 2026-05-16 at 3.38.59 PM.jpeg"},
  { id: 21, name: "AMARON INVERTRES BATTARES 200AH - 950VA", category:"luminous", price:19000, description:"capacity: 200ah(54 MONTHS) - 900va.", image:"60-hb950a-pure-sine-wave-inverter-with-am200tt54-15-amaron-original-imahbbhhgyzdbg2f.webp"},
  { id: 22, name: "AMAZE INVERTRES BATTARES 100AH - 700VA", category:"luminous", price:19000, description:"capacity: 100ah(36 MONTHS) - 700va.", image:"2036st-aq-900-square-wave-inverter-amaze-original-imagbuftp7sjypzp.webp"},
  { id: 23, name: "AMAZE INVERTRES BATTARES 135AH - 700VA", category:"luminous", price:19000, description:"capacity: 135ah(48 months) - 900va.", image:""},
  { id: 24, name: "AMAZE INVERTRES BATTARES 150AH - 900VA", category:"luminous", price:19000, description:"capacity: 150ah(60 months) - 900va.", image:""}
];

// Get products from localStorage (with admin panel edits) or use defaults
function getProducts() {
  const stored = localStorage.getItem("enivatorProducts");
  return stored ? JSON.parse(stored) : defaultProducts;
}

let products = [];
const productGrid = document.getElementById("productGrid");
const productCount = document.getElementById("productCount");
const searchInput = document.getElementById("searchInput");
const selectedProductInput = document.getElementById("selectedProduct");
const orderForm = document.getElementById("orderForm");
const orderMessage = document.getElementById("orderMessage");

const ORDER_DRAFT_KEY = "enivatorOrderDraft";
const API_BASE = "/api";

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, options);
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `Request failed: ${response.status}`);
  }
  return response.json();
}

async function apiGet(path) {
  return apiRequest(path, { method: "GET" });
}

async function apiPost(path, data) {
  return apiRequest(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

async function apiPut(path, data) {
  return apiRequest(path, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

async function apiDelete(path) {
  return apiRequest(path, { method: "DELETE" });
}

async function fetchProducts() {
  try {
    products = await apiGet("/products");
    renderProducts(products);
  } catch (error) {
    console.error("Unable to load products from server:", error);
    productCount.textContent = "Unable to load products from the database.";
  }
}

function saveOrderDraft() {
  const draft = {
    selectedProduct: selectedProductInput.value,
    customerName: document.getElementById("customerName").value,
    customerEmail: document.getElementById("customerEmail").value,
    customerPhone: document.getElementById("customerPhone").value,
    customerMessage: document.getElementById("customerMessage").value,
    deliveryAddress: document.getElementById("deliveryAddress").value,
  };
  localStorage.setItem(ORDER_DRAFT_KEY, JSON.stringify(draft));
}

function loadOrderDraft() {
  const rawDraft = localStorage.getItem(ORDER_DRAFT_KEY);
  if (!rawDraft) {
    selectedProductInput.value = "Enivator SolarMax 1500";
    return;
  }
  const draft = JSON.parse(rawDraft);
  selectedProductInput.value = draft.selectedProduct || "Enivator SolarMax 1500";
  document.getElementById("customerName").value = draft.customerName || "";
  document.getElementById("customerEmail").value = draft.customerEmail || "";
  document.getElementById("customerPhone").value = draft.customerPhone || "";
  document.getElementById("customerMessage").value = draft.customerMessage || "";
  document.getElementById("deliveryAddress").value = draft.deliveryAddress || "";
}

function clearOrderDraft() {
  localStorage.removeItem(ORDER_DRAFT_KEY);
}

function formatPrice(value) {
  return `৳ ${value.toFixed(2)}`;
}

function renderProducts(list) {
  productGrid.innerHTML = "";
  productCount.textContent = `${list.length} products available`;

  list.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <div class="product-card-content">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-meta">
          <span class="price">${formatPrice(product.price)}</span>
          <button class="btn btn-secondary" type="button" onclick="selectProduct(${product.id})">Book</button>
        </div>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

function selectProduct(productId) {
  const product = products.find((item) => item.id === productId);
  if (product) {
    selectedProductInput.value = `${product.name} — ${formatPrice(product.price)}`;
    saveOrderDraft();
    document.getElementById("customerName").focus();
    window.location.href = "#booking";
  }
}

async function saveOrder(order) {
  return apiPost("/orders", order);
}

orderForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(orderForm);
  const order = {
    product: formData.get("selectedProduct"),
    name: formData.get("customerName"),
    email: formData.get("customerEmail"),
    phone: formData.get("customerPhone"),
    message: formData.get("customerMessage"),
    address: formData.get("deliveryAddress"),
    price: formData.get("selectedProduct").split("—").pop().trim(),
  };

  try {
    await saveOrder(order);
    clearOrderDraft();
    orderForm.reset();
    selectedProductInput.value = "Enivator SolarMax 1500";
    orderMessage.textContent = "Booking received! Admin can now review the customer details in the admin dashboard.";
  } catch (error) {
    console.error("Order save failed:", error);
    orderMessage.textContent = "Unable to save booking. Please try again later.";
  }
});

orderForm.addEventListener("input", () => {
  saveOrderDraft();
});

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = products.filter((product) => {
    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    );
  });
  renderProducts(filtered);
});

window.addEventListener("DOMContentLoaded", () => {
  loadOrderDraft();
  fetchProducts();
});

// Refresh products from localStorage when page becomes visible (user returns from admin panel)
window.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    products = getProducts();
    renderProducts(products);
  }
});