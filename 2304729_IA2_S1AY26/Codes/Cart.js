// =====================
// CART.JS
// =====================

// Load cart from localStorage or initialize empty
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Ensure all prices are numbers
cart.forEach(item => {
    item.price = Number(item.price);
});

// =====================
// Function: Remove from Cart
// =====================
function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

// =====================
// Function: Load Cart
// =====================
function loadCart() {
    const container = document.getElementById("cart-container");
    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    cart.forEach(item => {
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <div class="cart-image"><img src="${item.image}" alt="${item.name}" /></div>
            <div class="cart-info">
                <p>${item.name}</p>
                <p>Price: $${Number(item.price).toFixed(2)}</p>
                <p>Quantity: ${item.quantity}</p>
                <button class="remove-item">Remove</button>
            </div>
        `;

        // Remove item button
        div.querySelector(".remove-item").addEventListener("click", () => {
            removeFromCart(item.name);
        });

        container.appendChild(div);
    });
}

// =====================
// Initialize cart display
// =====================
document.addEventListener("DOMContentLoaded", loadCart);
