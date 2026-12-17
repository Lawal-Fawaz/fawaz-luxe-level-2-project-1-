// GET CURRENT CUSTOMER

let orderUser = JSON.parse(localStorage.getItem("currentUser"));

// GET CUSTOMER'S SAVED ORDERS

let orderKey = orderUser ? `orders_${orderUser.email}` : null;

let orders = orderKey
    ? JSON.parse(localStorage.getItem(orderKey)) || []
    : [];

// GET HTML ELEMENTS

let orderList = document.getElementById("order-list");
let totalOrders = document.getElementById("total-orders");
let totalPurchased = document.getElementById("total-purchased");
let totalSpent = document.getElementById("total-spent");
let orderCount = document.getElementById("order-count");

// DISPLAY ORDER HISTORY

function displayOrders() {

    if (orders.length === 0) {

        orderList.innerHTML = `
            <div class="empty-orders">
                <div class="empty-orders-icon">📦</div>

                <h3>No orders yet</h3>

                <p>Your purchases will appear here
                after your first checkout.</p>

                <a href="index.html" class="empty-orders-button">
                    Explore Collection
                </a>
            </div>
        `;

    } else {

        orderList.innerHTML = orders.map(order => `

            <div class="order-card">

                <div class="order-card-header">

                    <div>
                        <p class="order-id">
                            #${order.id}
                        </p>

                        <p class="order-date">
                            ${new Date(order.date).toLocaleDateString("en-NG", {
                                day: "numeric",
                                month: "long",
                                year: "numeric"
                            })}
                        </p>
                    </div>

                    <span class="order-status">
                        ${order.status}
                    </span>

                </div>

                <div class="order-products">

                    ${order.items.map(item => `

                        <div class="order-product">

                            <div class="order-product-image">
                                <img src="${item.image}" alt="${item.name}">
                            </div>

                            <div class="order-product-info">

                                <span class="order-product-category">
                                    ${item.category}
                                </span>

                                <h4>${item.name}</h4>

                                <p class="order-product-quantity">
                                    Quantity: ${item.quantity}
                                </p>

                            </div>

                            <span class="order-product-price">
                                ₦${(item.price * item.quantity).toLocaleString()}
                            </span>

                        </div>

                    `).join("")}

                </div>

                <div class="order-card-footer">

                    <span class="order-total-label">
                        Order Total
                    </span>

                    <span class="order-total-amount">
                        ₦${order.totalPrice.toLocaleString()}
                    </span>

                </div>

            </div>

        `).join("");
    }

    updateOrderStats();
}

// UPDATE ORDER STATISTICS

function updateOrderStats() {

    let purchasedItems = orders.reduce((total, order) =>
        total + order.totalQuantity, 0
    );

    let amountSpent = orders.reduce((total, order) =>
        total + order.totalPrice, 0
    );

    totalOrders.innerText = orders.length;

    totalPurchased.innerText = purchasedItems;

    totalSpent.innerText = `₦${amountSpent.toLocaleString()}`;

    orderCount.innerText = `${orders.length} ${
        orders.length === 1 ? "Order" : "Orders"
    }`;
}

displayOrders();