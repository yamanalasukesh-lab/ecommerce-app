async function loadProducts() {

    const response = await fetch("http://localhost:3000/products");
    const products = await response.json();

    document.getElementById("products").innerHTML =
        products.map(product => `
            <div class="card">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick="addToCart(${product.id}, '${product.name}', ${product.price})">
                    Add to Cart
                </button>
            </div>
        `).join("");
}

async function addToCart(id, name, price) {

    await fetch("http://localhost:3000/cart", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ id, name, price })
    });

    alert("Added to Cart!");
}

loadProducts();
