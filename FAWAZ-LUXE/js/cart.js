// GET LOGGED-IN CUSTOMER

let cartUser = JSON.parse(localStorage.getItem("currentUser"));

let cartKey = cartUser ? `cart_${cartUser.email}` : null;

let cart = cartKey
    ? JSON.parse(localStorage.getItem(cartKey)) || []
    : [];


// GET HTML ELEMENTS

let cartItems = document.getElementById("cart-items");
let cartItemCount = document.getElementById("cart-item-count");
let summaryQuantity = document.getElementById("summary-quantity");
let cartSubtotal = document.getElementById("cart-subtotal");
let cartTotal = document.getElementById("cart-total");
let checkoutButton = document.getElementById("checkout-button");


// DISPLAY CART PRODUCTS

function displayCart() {

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">

                <div class="empty-cart-icon">🛍️</div>

                <h3>Your cart is empty</h3>

                <p>Discover something you'll love from our collection.</p>

                <a href="index.html" class="empty-cart-button">
                    Explore Collection
                </a>

            </div>
        `;

    } else {

        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">

                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>

                <div class="cart-item-info">

                    <span class="cart-item-category">
                        ${item.category}
                    </span>

                    <h3>${item.name}</h3>

                    <p class="cart-item-price">
                        ₦${item.price.toLocaleString()}
                    </p>

                    <div class="quantity-controls">

                        <button class="quantity-button"
                            onclick="decreaseQuantity(${item.id})"
                            ${item.quantity === 1 ? "disabled" : ""}>
                            −
                        </button>

                        <span class="quantity-value">
                            ${item.quantity}
                        </span>

                        <button class="quantity-button"
                            onclick="increaseQuantity(${item.id})">
                            +
                        </button>

                    </div>

                </div>

                <div class="cart-item-actions">

                    <span class="cart-item-total">
                        ₦${(item.price * item.quantity).toLocaleString()}
                    </span>

                    <button class="remove-button"
                        onclick="removeProduct(${item.id})">
                        Remove
                    </button>

                </div>

            </div>
        `).join("");
    }

    updateSummary();
}


// SAVE CART

function saveCart() {

    if (!cartKey) {
        return;
    }

    localStorage.setItem(cartKey, JSON.stringify(cart));

    displayCart();
}


// INCREASE QUANTITY

function increaseQuantity(productId) {

    let product = cart.find(item => item.id === productId);

    if (product) {

        product.quantity++;

        saveCart();
    }
}


// DECREASE QUANTITY

function decreaseQuantity(productId) {

    let product = cart.find(item => item.id === productId);

    if (product && product.quantity > 1) {

        product.quantity--;

        saveCart();
    }
}


// REMOVE PRODUCT

function removeProduct(productId) {

    let confirmation = confirm(
        "Are you sure you want to remove this product?"
    );

    if (confirmation) {

        cart = cart.filter(item => item.id !== productId);

        saveCart();
    }
}


// UPDATE ORDER SUMMARY

function updateSummary() {

    let totalQuantity = cart.reduce((total, item) =>
        total + item.quantity, 0
    );

    let totalPrice = cart.reduce((total, item) =>
        total + item.price * item.quantity, 0
    );

    cartItemCount.innerText = `${totalQuantity} Items`;

    summaryQuantity.innerText = totalQuantity;

    cartSubtotal.innerText = `₦${totalPrice.toLocaleString()}`;

    cartTotal.innerText = `₦${totalPrice.toLocaleString()}`;

    checkoutButton.disabled = cart.length === 0;
}


// SAVE COMPLETED ORDER

function saveOrder(totalQuantity, totalPrice) {

    let orderKey = `orders_${cartUser.email}`;

    let orders = JSON.parse(localStorage.getItem(orderKey)) || [];

    let newOrder = {
        id: "FL-" + Date.now(),
        date: new Date().toISOString(),
        items: cart.map(item => ({ ...item })),
        totalQuantity: totalQuantity,
        totalPrice: totalPrice,
        status: "Completed"
    };

    orders.unshift(newOrder);

    localStorage.setItem(orderKey, JSON.stringify(orders));

    return newOrder;
}


// CHECKOUT

checkoutButton.addEventListener("click", function () {

    if (!cartUser || cart.length === 0) {
        return;
    }

    let totalQuantity = cart.reduce((total, item) =>
        total + item.quantity, 0
    );

    let totalPrice = cart.reduce((total, item) =>
        total + item.price * item.quantity, 0
    );

    // SAVE ORDER BEFORE CLEARING CART

    let completedOrder = saveOrder(totalQuantity, totalPrice);

    let orderDetails = document.getElementById("order-details");

    orderDetails.innerHTML = `
        <p>Order ID:
            <strong>${completedOrder.id}</strong>
        </p>

        <p>Items Purchased:
            <strong>${totalQuantity}</strong>
        </p>

        <p>Order Total:
            <strong>₦${totalPrice.toLocaleString()}</strong>
        </p>

        <p>Demo checkout completed successfully.</p>
    `;

    // CLEAR SHOPPING CART

    cart = [];

    saveCart();

    // DISPLAY SUCCESS MODAL

    document.getElementById("checkout-modal").hidden = false;

    document.body.style.overflow = "hidden";

    document.querySelector(".checkout-home").focus();
});



displayCart();