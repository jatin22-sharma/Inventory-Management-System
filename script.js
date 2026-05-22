// LOGIN PROTECTION

let isLoggedIn = localStorage.getItem("isLoggedIn");

let currentPage = window.location.pathname.split("/").pop();

if (
  isLoggedIn !== "true" &&
  currentPage !== "login.html"
) {
  window.location.href = "login.html";
}

function goToPage(pageName) {
  window.location.href = pageName;
}

let productForm = document.getElementById("productForm");
let productTable = document.getElementById("productTable");

let products = JSON.parse(localStorage.getItem("products")) || [];

function showProducts() {
  if (!productTable) return;

  productTable.innerHTML = "";

  products.forEach(function(product, index) {
    let row = `
      <tr>
        <td>${product.name}</td>
        <td>${product.category}</td>
        <td>${product.stock}</td>
        <td>₹${product.price}</td>

        <td>
          <button class="edit-btn" onclick="editProduct(${index})">
            Edit
          </button>

          <button class="delete-btn" onclick="deleteProduct(${index})">
            Delete
          </button>
        </td>
      </tr>
    `;

    productTable.innerHTML += row;
  });
}

function deleteProduct(index) {
  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));
  showProducts();
}

function editProduct(index) {

  let product = products[index];

  document.getElementById("productName").value = product.name;
  document.getElementById("productCategory").value = product.category;
  document.getElementById("productStock").value = product.stock;
  document.getElementById("productPrice").value = product.price;

  products.splice(index, 1);

  localStorage.setItem("products", JSON.stringify(products));

  showProducts();
}

if (productForm) {
  productForm.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("productName").value;
    let category = document.getElementById("productCategory").value;
    let stock = document.getElementById("productStock").value;
    let price = document.getElementById("productPrice").value;

    let product = {
      name: name,
      category: category,
      stock: stock,
      price: price
    };

    products.push(product);

    localStorage.setItem("products", JSON.stringify(products));

    productForm.reset();

    showProducts();
  });
}

showProducts();

function searchProduct() {
  let searchInput = document.getElementById("searchInput");

  if (!searchInput || !productTable) return;

  let searchValue = searchInput.value.toLowerCase();

  productTable.innerHTML = "";

  products.forEach(function(product, index) {
    if (
      product.name.toLowerCase().includes(searchValue) ||
      product.category.toLowerCase().includes(searchValue)
    ) {
      let row = `
        <tr>
          <td>${product.name}</td>
          <td>${product.category}</td>
          <td>${product.stock}</td>
          <td>₹${product.price}</td>
          <td>
            <button class="edit-btn" onclick="editProduct(${index})">Edit</button>
            <button class="delete-btn" onclick="deleteProduct(${index})">Delete</button>
          </td>
        </tr>
      `;

      productTable.innerHTML += row;
    }
  });
}

function updateDashboard() {
  let totalProducts = document.getElementById("totalProducts");
  let totalStock = document.getElementById("totalStock");
  let lowStock = document.getElementById("lowStock");
  let totalValue = document.getElementById("totalValue");

  if (!totalProducts) return;

  let totalProductCount = products.length;

  let stockCount = 0;
  let lowStockCount = 0;
  let valueCount = 0;

  products.forEach(function(product) {
    stockCount += Number(product.stock);
    valueCount += Number(product.stock) * Number(product.price);

    if (Number(product.stock) <= 10) {
      lowStockCount++;
    }
  });

  totalProducts.innerText = totalProductCount;
  totalStock.innerText = stockCount;
  lowStock.innerText = lowStockCount;
  totalValue.innerText = "₹" + valueCount;
}

updateDashboard();

function showLowStockProducts() {
  let lowStockTable = document.getElementById("lowStockTable");

  if (!lowStockTable) return;

  lowStockTable.innerHTML = "";

  products.forEach(function(product) {
    if (Number(product.stock) <= 10) {
      let row = `
        <tr>
          <td>${product.name}</td>
          <td>${product.category}</td>
          <td>${product.stock}</td>
          <td><span class="status low-stock">Low Stock</span></td>
        </tr>
      `;

      lowStockTable.innerHTML += row;
    }
  });

  if (lowStockTable.innerHTML === "") {
    lowStockTable.innerHTML = `
      <tr>
        <td colspan="4">No low stock products found</td>
      </tr>
    `;
  }
}

showLowStockProducts();


let orderForm = document.getElementById("orderForm");
let orderTable = document.getElementById("orderTable");

let orders = JSON.parse(localStorage.getItem("orders")) || [];

function showOrders() {
  if (!orderTable) return;

  orderTable.innerHTML = "";

  orders.forEach(function(order, index) {
    let row = `
      <tr>
        <td>${order.customer}</td>
        <td>${order.product}</td>
        <td>${order.quantity}</td>
        <td>₹${order.amount}</td>
        <td>
          <button class="delete-btn" onclick="deleteOrder(${index})">Delete</button>
        </td>
      </tr>
    `;

    orderTable.innerHTML += row;
  });
}

if (orderForm) {
  orderForm.addEventListener("submit", function(e) {
    e.preventDefault();

    let order = {
      customer: document.getElementById("customerName").value,
      product: document.getElementById("orderProduct").value,
      quantity: document.getElementById("orderQuantity").value,
      amount: document.getElementById("orderAmount").value
    };

    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    orderForm.reset();
    showOrders();
  });
}

function deleteOrder(index) {
  orders.splice(index, 1);
  localStorage.setItem("orders", JSON.stringify(orders));
  showOrders();
}

showOrders();

let supplierForm = document.getElementById("supplierForm");
let supplierTable = document.getElementById("supplierTable");

let suppliers = JSON.parse(localStorage.getItem("suppliers")) || [];

function showSuppliers() {
  if (!supplierTable) return;

  supplierTable.innerHTML = "";

  suppliers.forEach(function(supplier, index) {
    let row = `
      <tr>
        <td>${supplier.name}</td>
        <td>${supplier.company}</td>
        <td>${supplier.phone}</td>
        <td>${supplier.product}</td>
        <td>
          <button class="delete-btn" onclick="deleteSupplier(${index})">Delete</button>
        </td>
      </tr>
    `;

    supplierTable.innerHTML += row;
  });
}

if (supplierForm) {
  supplierForm.addEventListener("submit", function(e) {
    e.preventDefault();

    let supplier = {
      name: document.getElementById("supplierName").value,
      company: document.getElementById("supplierCompany").value,
      phone: document.getElementById("supplierPhone").value,
      product: document.getElementById("supplierProduct").value
    };

    suppliers.push(supplier);
    localStorage.setItem("suppliers", JSON.stringify(suppliers));

    supplierForm.reset();
    showSuppliers();
  });
}

function deleteSupplier(index) {
  suppliers.splice(index, 1);
  localStorage.setItem("suppliers", JSON.stringify(suppliers));
  showSuppliers();
}

showSuppliers();
function updateReports() {
  let reportProducts = document.getElementById("reportProducts");
  let reportOrders = document.getElementById("reportOrders");
  let reportSuppliers = document.getElementById("reportSuppliers");
  let reportSales = document.getElementById("reportSales");

  if (!reportProducts) return;

  let totalSales = 0;

  orders.forEach(function(order) {
    totalSales += Number(order.amount);
  });

  reportProducts.innerText = products.length;
  reportOrders.innerText = orders.length;
  reportSuppliers.innerText = suppliers.length;
  reportSales.innerText = "₹" + totalSales;

  document.getElementById("inventoryStatus").innerText = products.length + " Products";
  document.getElementById("orderStatus").innerText = orders.length + " Orders";
  document.getElementById("supplierStatus").innerText = suppliers.length + " Suppliers";
}

updateReports();

function saveSettings() {
  let storeName = document.getElementById("storeName").value;
  let ownerName = document.getElementById("ownerName").value;
  let contactNumber = document.getElementById("contactNumber").value;

  localStorage.setItem("storeName", storeName);
  localStorage.setItem("ownerName", ownerName);
  localStorage.setItem("contactNumber", contactNumber);

  showSettings();
}

function showSettings() {
  let showStore = document.getElementById("showStore");

  if (!showStore) return;

  document.getElementById("showStore").innerText =
    localStorage.getItem("storeName") || "Not saved";

  document.getElementById("showOwner").innerText =
    localStorage.getItem("ownerName") || "Not saved";

  document.getElementById("showContact").innerText =
    localStorage.getItem("contactNumber") || "Not saved";
}

showSettings();

let loginForm = document.getElementById("loginForm");

if (loginForm) {

  loginForm.addEventListener("submit", function(e) {

    e.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email === "admin@gmail.com" && password === "admin123"){

      localStorage.setItem("isLoggedIn", true);

      window.location.href = "index.html";

    } else {

      alert("Invalid Email or Password");

    }

  });

}

function logout() {

  localStorage.removeItem("isLoggedIn");

  window.location.href = "login.html";
}