
const products = [
  {id: 1, name: "قميص رجالي", price: 350, category: "clothes", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600"},
  {id: 2, name: "ساعة أنيقة", price: 500, category: "accessories", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"},
  {id: 3, name: "حذاء رياضي", price: 650, category: "shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"},
  {id: 4, name: "عطر مميز", price: 400, category: "perfumes", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600"},
  {id: 5, name: "تيشيرت قطني", price: 250, category: "clothes", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"},
  {id: 6, name: "نظارة شمسية", price: 300, category: "accessories", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"}
];

let cart = [];

const productGrid = document.getElementById("productGrid");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const totalPrice = document.getElementById("totalPrice");

function displayProducts(category = "all", search = "") {
  const filtered = products.filter(product => {
    return (category === "all" || product.category === category) &&
      product.name.includes(search);
  });

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.price} جنيه</p>
        <button class="add-btn" onclick="addToCart(${product.id})">
          أضف إلى السلة
        </button>
      </div>
    </article>
  `).join("");

  if (!filtered.length) {
    productGrid.innerHTML = "<p>لا توجد منتجات مطابقة.</p>";
  }
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({id, quantity: 1});
  }

  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);

    cartItems.innerHTML += `
      <div class="cart-item">
        <strong>${product.name}</strong>

        <span>${product.price * item.quantity} جنيه</span>

        <div class="quantity-controls">
          <button onclick="changeQuantity(${item.id}, 1)">+</button>
          <span>${item.quantity}</span>
          <button onclick="changeQuantity(${item.id}, -1)">-</button>
        </div>

        <button class="remove-btn" onclick="removeFromCart(${item.id})">
          حذف
        </button>
      </div>
    `;
  });

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);

  cartCount.textContent = count;
  totalPrice.textContent = total + " جنيه";
}

function changeQuantity(id, amount) {
  const item = cart.find(item => item.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeFromCart(id);
    return;
  }

  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// تصنيفات المنتجات
document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    displayProducts(button.dataset.category,
      document.getElementById("searchInput").value.trim());
  });
});

// البحث
document.getElementById("searchInput").addEventListener("input", event => {
  const active = document.querySelector(".category.active");

  displayProducts(
    active.dataset.category,
    event.target.value.trim()
  );
});

// فتح السلة
document.getElementById("cartToggle").addEventListener("click", () => {
  document.getElementById("cartSection").scrollIntoView({
    behavior: "smooth"
  });
});

// الانتقال للدفع
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("السلة فارغة، أضف بعض المنتجات أولاً.");
    return;
  }

  document.getElementById("checkout").scrollIntoView({
    behavior: "smooth"
  });
});

// قائمة الموبايل
document.getElementById("menuToggle").addEventListener("click", () => {
  document.querySelector("nav").classList.toggle("show");
});

// تأكيد الطلب التجريبي
document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();

  if (cart.length === 0) {
    alert("السلة فارغة.");
    return;
  }

  const name = document.getElementById("customerName").value.trim();

  document.getElementById("orderMessage").textContent =
    `شكراً ${name}، تم تسجيل طلبك التجريبي بنجاح.`;

  cart = [];
  updateCart();
  event.target.reset();
});

// تشغيل المتجر
displayProducts();
updateCart();
