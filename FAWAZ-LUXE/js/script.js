let productGrid = document.getElementById("product-grid");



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

                <button class="add-to-cart">
                    Add to Cart
                </button>

            </div>

        </div>
    `).join("");
}

displayProducts(products);