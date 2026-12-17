let productGrid = document.getElementById("product-grid");

// DISPLAY PRODUCTS

function displayProducts(productList) {
  productGrid.innerHTML = productList.map(product => `

    <div class="product-card">

      <div class="product-image"
           onclick="openProductModal(${product.id})"
           tabindex="0"
           role="button"
           aria-label="View ${product.name}"
           onkeydown="if(event.key === 'Enter' || event.key === ' ') {
             event.preventDefault();
             openProductModal(${product.id});
           }">

        <img src="${product.image}" alt="${product.name}">

      </div>

      <div class="product-info">

        <span class="product-category">
          ${product.category}
        </span>

        <h3>${product.name}</h3>

        <p class="product-price">
          ₦${product.price.toLocaleString()}
        </p>

        <button class="add-to-cart"
                onclick="addToCart(${product.id})">
          Add to Cart
        </button>

      </div>

    </div>

  `).join("");
}

displayProducts(products);


// SEARCH AND CATEGORY FILTERING

let searchInput = document.getElementById("search-input");
let categoryFilter = document.getElementById("category-filter");

function filterProducts() {

  let searchValue = searchInput.value.toLowerCase().trim();

  let selectedCategory = categoryFilter.value;

  let filteredProducts = products.filter(product => {

    let matchesSearch = product.name.toLowerCase().includes(searchValue);

    let matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;

  });

  displayProducts(filteredProducts);

  if (filteredProducts.length === 0) {

    productGrid.innerHTML = `
      <p class="no-products">No products found.</p>
    `;

  }
}


// SEARCH EVENT

searchInput.addEventListener("input", filterProducts);


// CATEGORY FILTER EVENT

categoryFilter.addEventListener("change", filterProducts);


// CLICKABLE CATEGORY CARDS

let categoryCards = document.querySelectorAll(".category-card");

categoryCards.forEach(card => {

  card.addEventListener("click", function () {

    categoryFilter.value = card.dataset.category;

    searchInput.value = "";

    filterProducts();

    document.getElementById("products").scrollIntoView({
      behavior: "smooth"
    });

  });

});


// PERSONALIZED WELCOME GREETING

let loggedInUser = JSON.parse(localStorage.getItem("currentUser"));

let userGreeting = document.getElementById("user-greeting");

if (loggedInUser && userGreeting) {

  let firstName = loggedInUser.fullName.trim().split(" ")[0];

  userGreeting.innerText = `Welcome back, ${firstName}!`;

}


// ANIMATED MOBILE NAVIGATION

let menuButton = document.getElementById("menu-button");

let navLinks = document.getElementById("nav-links");

menuButton.addEventListener("click", function () {

  menuButton.classList.toggle("active");

  navLinks.classList.toggle("active");

  menuButton.setAttribute(
    "aria-expanded",
    navLinks.classList.contains("active")
  );

});


// CLOSE MENU FUNCTION

function closeMenu() {

  navLinks.classList.remove("active");

  menuButton.classList.remove("active");

  menuButton.setAttribute("aria-expanded", "false");

}


// CLOSE MENU AFTER CLICKING A LINK

let navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(link => {

  link.addEventListener("click", function () {

    closeMenu();

  });

});


// CLOSE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", function (event) {

  if (
    !navLinks.contains(event.target) &&
    !menuButton.contains(event.target)
  ) {

    closeMenu();

  }

});


// CUSTOMER SHOPPING CART

let cartKey = loggedInUser
  ? `cart_${loggedInUser.email}`
  : null;

let cart = cartKey
  ? JSON.parse(localStorage.getItem(cartKey)) || []
  : [];


// ADD TO CART

function addToCart(productId, quantity = 1) {

  if (!loggedInUser) {

    window.location.href = "login.html";

    return;

  }

  let selectedProduct = products.find(
    product => product.id === productId
  );

  if (!selectedProduct) {

    return;

  }

  let existingProduct = cart.find(
    item => item.id === productId
  );

  if (existingProduct) {

    existingProduct.quantity += quantity;

  } else {

    cart.push({

      id: selectedProduct.id,

      name: selectedProduct.name,

      price: selectedProduct.price,

      image: selectedProduct.image,

      category: selectedProduct.category,

      quantity: quantity

    });

  }

  localStorage.setItem(cartKey, JSON.stringify(cart));

  updateCartCount();

  showNotification(
    `${quantity} × ${selectedProduct.name} added to cart!`
  );

}


// UPDATE CART COUNTER

function updateCartCount() {

  let totalQuantity = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  document.getElementById("cart-count").innerText =
    totalQuantity;

}

updateCartCount();


// CART NOTIFICATION

let notificationTimer;

function showNotification(message) {

  let notification = document.getElementById("cart-notification");

  notification.innerText = message;

  notification.classList.add("show");

  clearTimeout(notificationTimer);

  notificationTimer = setTimeout(function () {

    notification.classList.remove("show");

  }, 2500);

}


// ========================================
// PRODUCT DETAILS MODAL
// ========================================

let productModal = document.getElementById("product-modal");

let selectedModalProduct = null;

let modalQuantity = 1;

let previousFocus = null;

let previousOverflow = "";


// OPEN PRODUCT MODAL

function openProductModal(productId) {

  if (!productModal) {

    console.error("Product modal HTML is missing.");

    return;

  }

  selectedModalProduct = products.find(
    product => product.id === productId
  );

  if (!selectedModalProduct) {

    return;

  }

  modalQuantity = 1;

  document.getElementById("modal-image").src =
    selectedModalProduct.image;

  document.getElementById("modal-image").alt =
    selectedModalProduct.name;

  document.getElementById("modal-category").innerText =
    selectedModalProduct.category;

  document.getElementById("modal-name").innerText =
    selectedModalProduct.name;

  document.getElementById("modal-description").innerText =
    selectedModalProduct.description || "Explore our premium collection.";

  updateModalQuantity();

  previousFocus = document.activeElement;

  previousOverflow = document.body.style.overflow;

  productModal.hidden = false;

  document.body.style.overflow = "hidden";

  document.querySelector(".close-product-modal").focus();

}


// CLOSE PRODUCT MODAL

function closeProductModal() {

  if (!productModal || productModal.hidden) {

    return;

  }

  productModal.hidden = true;

  document.body.style.overflow = previousOverflow;

  selectedModalProduct = null;

  modalQuantity = 1;

  if (previousFocus) {

    previousFocus.focus();

  }

}


// INCREASE QUANTITY

function increaseModalQuantity() {

  if (!selectedModalProduct) {

    return;

  }

  modalQuantity++;

  updateModalQuantity();

}


// DECREASE QUANTITY

function decreaseModalQuantity() {

  if (modalQuantity > 1) {

    modalQuantity--;

    updateModalQuantity();

  }

}


// UPDATE MODAL QUANTITY AND PRICE

function updateModalQuantity() {

  if (!selectedModalProduct) {

    return;

  }

  document.getElementById("modal-quantity").innerText =
    modalQuantity;

  let totalPrice =
    selectedModalProduct.price * modalQuantity;

  document.getElementById("modal-price").innerText =
    `₦${totalPrice.toLocaleString()}`;

}


// ADD SELECTED MODAL PRODUCT TO CART

function addModalProductToCart() {

  if (!selectedModalProduct) {

    return;

  }

  addToCart(selectedModalProduct.id, modalQuantity);

  closeProductModal();

}


// CLOSE MODAL WHEN CLICKING OUTSIDE

if (productModal) {

  productModal.addEventListener("click", function (event) {

    if (event.target === productModal) {

      closeProductModal();

    }

  });

}


// KEYBOARD CONTROLS

document.addEventListener("keydown", function (event) {

  if (event.key === "Escape") {

    closeMenu();

    closeProductModal();

  }

  // KEEP KEYBOARD FOCUS INSIDE OPEN MODAL

  if (
    event.key === "Tab" &&
    productModal &&
    !productModal.hidden
  ) {

    let focusableElements =
      productModal.querySelectorAll("button:not([disabled])");

    let firstElement = focusableElements[0];

    let lastElement =
      focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {

      event.preventDefault();

      lastElement.focus();

    } else if (
      !event.shiftKey &&
      document.activeElement === lastElement
    ) {

      event.preventDefault();

      firstElement.focus();

    }

  }

});


// PROMOTIONAL CATEGORY BUTTONS

function shopCategory(category) {

    categoryFilter.value = category;

    searchInput.value = "";

    filterProducts();

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}


// AUTOMATIC FOOTER YEAR

document.getElementById("footer-year").innerText =
    new Date().getFullYear();