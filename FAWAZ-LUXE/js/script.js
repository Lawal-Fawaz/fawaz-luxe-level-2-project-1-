let productGrid = document.getElementById("product-grid");

// DISPLAY PRODUCTS

function displayProducts(productList) {
    productGrid.innerHTML = productList.map(product => `
        <div class="product-card">

            <div class="product-image">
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

        let matchesCategory = selectedCategory === "All" ||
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

if (loggedInUser) {

    let firstName = loggedInUser.fullName.split(" ")[0];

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

    if (!navLinks.contains(event.target) &&
        !menuButton.contains(event.target)) {

        closeMenu();
    }
});


// CLOSE MENU WHEN PRESSING ESCAPE

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeMenu();
    }
});


// CUSTOMER SHOPPING CART

let cartKey = loggedInUser ? `cart_${loggedInUser.email}` : null;

let cart = cartKey
    ? JSON.parse(localStorage.getItem(cartKey)) || []
    : [];


// ADD TO CART

function addToCart(productId) {

    if (!loggedInUser) {
        window.location.href = "login.html";
        return;
    }

    let selectedProduct = products.find(product =>
        product.id === productId
    );

    if (!selectedProduct) {
        return;
    }

    let existingProduct = cart.find(item =>
        item.id === productId
    );

    if (existingProduct) {

        existingProduct.quantity += 1;

    } else {

        cart.push({
            id: selectedProduct.id,
            name: selectedProduct.name,
            price: selectedProduct.price,
            image: selectedProduct.image,
            category: selectedProduct.category,
            quantity: 1
        });
    }

    localStorage.setItem(cartKey, JSON.stringify(cart));

    updateCartCount();

    showNotification(`${selectedProduct.name} added to cart!`);
}


// UPDATE CART COUNTER

function updateCartCount() {

    let totalQuantity = cart.reduce((total, item) =>
        total + item.quantity, 0
    );

    document.getElementById("cart-count").innerText = totalQuantity;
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