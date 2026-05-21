const adminForm = document.getElementById("adminLoginForm");
const adminMessage = document.getElementById("adminLoginMessage");
const adminDashboard = document.getElementById("adminDashboard");
const ordersBody = document.getElementById("ordersBody");
const noOrdersMessage = document.getElementById("noOrdersMessage");
const refreshOrdersButton = document.getElementById("refreshOrders");
const clearOrdersButton = document.getElementById("clearOrders");
const adminSettingsForm = document.getElementById("adminSettingsForm");
const adminEmailInput = document.getElementById("adminEmail");
const newAdminPasswordInput = document.getElementById("newAdminPassword");
const confirmAdminPasswordInput = document.getElementById("confirmAdminPassword");

const DEFAULT_ADMIN_SETTINGS = {
  password: "950231",
  email: "srinusaikadali9100@gmail.com"
};

const API_BASE = "/api";
let products = [];

function getAdminSettings() {
  const raw = localStorage.getItem("enivatorAdminSettings");
  return raw ? JSON.parse(raw) : DEFAULT_ADMIN_SETTINGS;
}

function saveAdminSettings(settings) {
  localStorage.setItem("enivatorAdminSettings", JSON.stringify(settings));
}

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

function renderOrders(orders) {
  ordersBody.innerHTML = "";
  if (!orders || orders.length === 0) {
    noOrdersMessage.textContent = "No booking orders found yet. Once customers submit the form, orders will appear here.";
    return;
  }
  noOrdersMessage.textContent = "";
  orders.forEach((order) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${order.datetime}</td>
      <td>${order.product}</td>
      <td>${order.name}</td>
      <td>${order.email}</td>
      <td>${order.phone}</td>
      <td>${order.message}</td>
      <td>${order.address}</td>
      <td>${order.price}</td>
    `;
    ordersBody.appendChild(row);
  });
}

async function fetchOrders() {
  try {
    const orders = await apiGet("/orders");
    renderOrders(orders);
  } catch (error) {
    console.error("Failed to load orders:", error);
    noOrdersMessage.textContent = "Unable to load orders from the database.";
  }
}

function renderAdminSettings() {
  const settings = getAdminSettings();
  adminEmailInput.value = settings.email;
}

adminForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const password = document.getElementById("adminPassword").value.trim();
  const settings = getAdminSettings();
  if (password === settings.password) {
    adminMessage.textContent = "Access granted. Loading order dashboard...";
    adminDashboard.classList.remove("hidden");
    fetchOrders();
    renderAdminSettings();
    fetchProducts();
  } else {
    adminMessage.textContent = "Invalid password. Please try again.";
    adminDashboard.classList.add("hidden");
  }
});

adminSettingsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = adminEmailInput.value.trim();
  const newPassword = newAdminPasswordInput.value;
  const confirmPassword = confirmAdminPasswordInput.value;
  const settings = getAdminSettings();

  if (newPassword || confirmPassword) {
    if (newPassword !== confirmPassword) {
      adminMessage.textContent = "Passwords do not match. Please try again.";
      return;
    }
    settings.password = newPassword;
  }

  settings.email = email;
  saveAdminSettings(settings);
  newAdminPasswordInput.value = "";
  confirmAdminPasswordInput.value = "";
  adminMessage.textContent = "Admin settings saved successfully.";
});

refreshOrdersButton.addEventListener("click", () => {
  fetchOrders();
});

// Product Management Functions
const productsGrid = document.getElementById("productsGrid");
const noProductsMessage = document.getElementById("noProductsMessage");
const refreshProductsButton = document.getElementById("refreshProducts");
const addProductButton = document.getElementById("addProductButton");
const editModalTitle = document.getElementById("editModalTitle");
const saveProductButton = document.getElementById("saveProductButton");

const defaultProducts = [
  { id: 1, name: "LUMINOUS INVERTRES BATTARES 135AH - 800VA", category: "luminous", price: 19000, description: "capacity: 135ah(48 MONTHS) - 800va.", image: "shopping.webp" },
  { id: 2, name: "LUMINOUS INVERTRES BATTARES 150AH - 900VA", category: "luminous", price: 19000, description: "capacity: 150ah(60 MONTHS) - 900va.", image: "LUMINOUS-INVERLAST-ILTT-18000N-1.jpg" },
  { id: 3, name: "LUMINOUS INVERTRES BATTARES 160AH - 900VA", category: "luminous", price: 19000, description: "capacity: 160ah(66 MONTHS) - 900va.", image: "61ozuWj0WcL._SL1500_.jpg" },
  { id: 4, name: "LUMINOUS INVERTRES BATTARES 160AH - 1050VA", category: "luminous", price: 19000, description: "capacity: 160ah(66 MONTHS) - 1050va.", image: "Eco-watt-neo-1050-ILTT20060.jpeg" },
  { id: 5, name: "LUMINOUS INVERTRES BATTARES 200AH - 1050VA", category: "luminous", price: 19000, description: "capacity: 200ah(48 MONTHS) - 1050va.", image: "200ah.webp" },
  { id: 6, name: "LUMINOUS INVERTRES BATTARES 200AH - 1050VA", category: "luminous", price: 19000, description: "capacity: 200ah(60 MONTHS) - 1050va.", image: "Eco-watt-neo-1050-ILTT25060 - Copy.jpeg" },
  { id: 7, name: "LUMINOUS INVERTRES BATTARES 200AH - 1050VA", category: "luminous", price: 19000, description: "capacity: 200ah(66 MONTHS) - 1050va.", image: "346_Luminous_Ultra Charge_UCTT-25066-200AH.png" },
  { id: 8, name: "EXIDE INVERTRES BATTARES 150AH - 900VA", category: "luminous", price: 19000, description: "capacity: 150ah(48 months) - 900va.", image: "690f1d93e84dd912ac82198f.jpg" },
  { id: 9, name: "EXIDE INVERTRES BATTARES 150AH - 900VA", category: "luminous", price: 19000, description: "capacity: 150ah(60 months) - 900va.", image: "610t5YvRO+L._SL1500_.jpg" },
  { id: 10, name: "EXIDE INVERTRES BATTARES 200AH - 1125VA", category: "luminous", price: 19000, description: "capacity: 200ah(48 months) - 1125va.", image: "690f1d93e84dd912ac82198f.jpg" },
  { id: 11, name: "EXIDE INVERTRES BATTARES 200AH - 1125VA", category: "luminous", price: 19000, description: "capacity: 200ah(60 months) - 1125va.", image: "71T0e20eSOL._SX679_.jpg" },
  { id: 12, name: "EXIDE EL INVERTRES BATTARES 150AH - 900VA", category: "luminous", price: 19000, description: "capacity: 150ah(36 months) - 900va.", image: "WhatsApp Image 2026-05-16 at 2.46.02 PM.jpeg" },
  { id: 13, name: "EXIDE EL INVERTRES BATTARES 150AH - 900VA", category: "luminous", price: 19000, description: "capacity: 150ah(48 months) - 900va.", image: "WhatsApp Image 2026-05-16 at 2.46.01 PM (1).jpeg" },
  { id: 14, name: "EXIDE EL INVERTRES BATTARES 200AH - 900VA", category: "luminous", price: 19000, description: "capacity: 2000ah(48 months) - 1125va.", image: "WhatsApp Image 2026-05-16 at 2.46.00 PM.jpeg" },
  { id: 15, name: "EXIDE EL INVERTRES BATTARES 200AH - 900VA", category: "luminous", price: 19000, description: "capacity: 200ah(72 months) - 1125va.", image: "WhatsApp Image 2026-05-16 at 2.46.01 PM.jpeg" },
  { id: 16, name: "AMARON INVERTRES BATTARES 130AH - 750VA", category: "luminous", price: 19000, description: "capacity: 130ah(36 months) - 750va.", image: "WhatsApp Image 2026-05-16 at 3.38.59 PM (1).jpeg" },
  { id: 17, name: "AMARON INVERTRES BATTARES 150AH - 950VA", category: "luminous", price: 19000, description: "capacity: 150ah'S'(54 months) - 950va.", image: "56-hb1250a-pure-sine-wave-inverter-with-am150tt54-15-amaron-original-imahbbhgmysxsrus.webp" },
  { id: 18, name: "AMARON INVERTRES BATTARES 150AH - 950VA", category: "luminous", price: 19000, description: "capacity: 150ah(42 MONTHS) - 950va.", image: "WhatsApp Image 2026-05-16 at 3.38.59 PM.jpeg" },
  { id: 19, name: "AMARON INVERTRES BATTARES 150AH - 950VA", category: "luminous", price: 19000, description: "capacity: 150ah(54 MONTHS) - 950va.", image: "56-hb1250a-pure-sine-wave-inverter-with-am150tt54-15-amaron-original-imahbbhgmysxsrus.webp" },
  { id: 20, name: "AMARON INVERTRES BATTARES 200AH - 950VA", category: "luminous", price: 19000, description: "capacity: 200ah(42 MONTHS) - 900va.", image: "WhatsApp Image 2026-05-16 at 3.38.59 PM.jpeg" },
  { id: 21, name: "AMARON INVERTRES BATTARES 200AH - 950VA", category: "luminous", price: 19000, description: "capacity: 200ah(54 MONTHS) - 900va.", image: "60-hb950a-pure-sine-wave-inverter-with-am200tt54-15-amaron-original-imahbbhhgyzdbg2f.webp" },
  { id: 22, name: "AMAZE INVERTRES BATTARES 100AH - 700VA", category: "luminous", price: 19000, description: "capacity: 100ah(36 MONTHS) - 700va.", image: "2036st-aq-900-square-wave-inverter-amaze-original-imagbuftp7sjypzp.webp" },
  { id: 23, name: "AMAZE INVERTRES BATTARES 135AH - 700VA", category: "luminous", price: 19000, description: "capacity: 135ah(48 months) - 900va.", image: "" },
  { id: 24, name: "AMAZE INVERTRES BATTARES 150AH - 900VA", category: "luminous", price: 19000, description: "capacity: 150ah(60 months) - 900va.", image: "" }
];

async function fetchProducts() {
  try {
    products = await apiGet("/products");
  } catch (error) {
    console.error("Failed to load products:", error);
    products = defaultProducts;
  }
  renderProducts();
}

function renderProducts() {
  productsGrid.innerHTML = "";
  
  if (!products || products.length === 0) {
    noProductsMessage.textContent = "No products available. Add products to manage them.";
    return;
  }
  
  noProductsMessage.textContent = "";
  
  products.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.className = "product-management-card";
    productCard.innerHTML = `
      <div class="product-image-wrapper">
        <img src="${product.image}" alt="${product.name}" class="product-image" />
      </div>
      <div class="product-details">
        <h4>${product.name}</h4>
        <p class="product-description">${product.description}</p>
        <div class="product-footer">
          <span class="product-price">৳ ${product.price.toFixed(2)}</span>
          <div class="product-actions">
            <button class="btn btn-secondary btn-small" onclick="openEditModal(${product.id})">Edit</button>
            <button class="btn btn-danger btn-small" onclick="deleteProduct(${product.id})">Delete</button>
          </div>
        </div>
      </div>
    `;
    productsGrid.appendChild(productCard);
  });
}

async function deleteProduct(productId) {
  if (confirm("Are you sure you want to delete this product?")) {
    try {
      await apiDelete(`/products/${productId}`);
      products = products.filter((p) => p.id !== productId);
      renderProducts();
      adminMessage.textContent = "Product deleted successfully.";
    } catch (error) {
      console.error("Unable to delete product:", error);
      adminMessage.textContent = "Unable to delete product. Please try again.";
    }
  }
}

function openEditModal(productId) {
  const product = products.find((p) => p.id === productId);
  
  if (product) {
    const editProductFileInput = document.getElementById("editProductFile");
    const pasteImageArea = document.getElementById("pasteImageArea");

    document.getElementById("editProductId").value = product.id;
    document.getElementById("editProductName").value = product.name;
    document.getElementById("editProductCategory").value = product.category || "";
    document.getElementById("editProductDescription").value = product.description;
    document.getElementById("editProductPrice").value = product.price;
    document.getElementById("editProductImage").value = product.image;
    editPhotoPreview.src = product.image;
    editProductFileInput.value = "";
    pasteImageArea.textContent = "";
    editModalTitle.textContent = "Edit Product";
    saveProductButton.textContent = "Save Changes";
    document.getElementById("editProductModal").classList.remove("hidden");
  }
}

function openAddProductModal() {
  const editProductFileInput = document.getElementById("editProductFile");
  const pasteImageArea = document.getElementById("pasteImageArea");

  document.getElementById("editProductId").value = "";
  document.getElementById("editProductName").value = "";
  document.getElementById("editProductCategory").value = "luminous";
  document.getElementById("editProductDescription").value = "";
  document.getElementById("editProductPrice").value = "";
  document.getElementById("editProductImage").value = "";
  editPhotoPreview.src = "";
  editProductFileInput.value = "";
  pasteImageArea.textContent = "";
  editModalTitle.textContent = "Add Product";
  saveProductButton.textContent = "Add Product";
  document.getElementById("editProductModal").classList.remove("hidden");
}

function closeEditModal() {
  document.getElementById("editProductModal").classList.add("hidden");
}

async function saveEditedProduct(event) {
  event.preventDefault();
  
  const productId = parseInt(document.getElementById("editProductId").value);
  const newProductData = {
    name: document.getElementById("editProductName").value,
    category: document.getElementById("editProductCategory").value || "luminous",
    description: document.getElementById("editProductDescription").value,
    price: parseFloat(document.getElementById("editProductPrice").value) || 0,
    image: document.getElementById("editProductImage").value,
  };
  
  try {
    if (!isNaN(productId)) {
      const updatedProduct = await apiPut(`/products/${productId}`, newProductData);
      products = products.map((product) => product.id === productId ? updatedProduct : product);
      renderProducts();
      closeEditModal();
      adminMessage.textContent = "Product updated successfully!";
      return;
    }

    const newProduct = await apiPost("/products", newProductData);
    products.unshift(newProduct);
    renderProducts();
    closeEditModal();
    adminMessage.textContent = "Product added successfully!";
  } catch (error) {
    console.error("Unable to save product:", error);
    adminMessage.textContent = "Unable to save product. Please try again.";
  }
}

document.getElementById("editProductForm").addEventListener("submit", saveEditedProduct);

// Update photo preview as user types
const editProductImageInput = document.getElementById("editProductImage");
const editProductFileInput = document.getElementById("editProductFile");
const pasteImageArea = document.getElementById("pasteImageArea");
const editPhotoPreview = document.getElementById("editPhotoPreview");

editProductImageInput.addEventListener("input", (e) => {
  editPhotoPreview.src = e.target.value;
});

editProductFileInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (loadEvent) => {
    const dataUrl = loadEvent.target.result;
    editProductImageInput.value = dataUrl;
    editPhotoPreview.src = dataUrl;
    pasteImageArea.textContent = "";
  };
  reader.readAsDataURL(file);
});

pasteImageArea.addEventListener("paste", (event) => {
  const clipboardItems = Array.from(event.clipboardData.items);
  const imageItem = clipboardItems.find((item) => item.type.startsWith("image/"));

  if (imageItem) {
    event.preventDefault();
    const blob = imageItem.getAsFile();
    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      const dataUrl = loadEvent.target.result;
      editProductImageInput.value = dataUrl;
      editPhotoPreview.src = dataUrl;
      pasteImageArea.textContent = "";
    };
    reader.readAsDataURL(blob);
    return;
  }

  const text = event.clipboardData.getData("text/plain").trim();
  if (text && (text.startsWith("http://") || text.startsWith("https://"))) {
    event.preventDefault();
    editProductImageInput.value = text;
    editPhotoPreview.src = text;
    pasteImageArea.textContent = "";
  }
});

refreshProductsButton.addEventListener("click", () => {
  fetchProducts();
});

addProductButton.addEventListener("click", () => {
  openAddProductModal();
});

clearOrdersButton.addEventListener("click", async () => {
  if (confirm("Clear all stored orders? This cannot be undone.")) {
    try {
      await apiDelete("/orders");
      renderOrders([]);
      adminMessage.textContent = "All orders cleared.";
    } catch (error) {
      console.error("Unable to clear orders:", error);
      adminMessage.textContent = "Unable to clear orders. Please try again.";
    }
  }
});

window.addEventListener("DOMContentLoaded", () => {
  // Admin dashboard loads orders only after successful login.
});