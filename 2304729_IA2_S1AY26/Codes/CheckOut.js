
// Load Cart

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function loadCheckout() {
    const orderItems = document.getElementById("order-items");
    orderItems.innerHTML = "";


    let subtotal = 0;

    cart.forEach(item => {
        const itemDiv = document.createElement("div");
        itemDiv.className = "checkout-item";
        const itemTotal = item.price * item.quantity;

        subtotal += itemTotal;

        itemDiv.innerHTML = `
            <div class="ci-left">
                <img src="${item.image}" alt="${item.name}">
                <p>${item.name} (x${item.quantity})</p>
            </div>
            <div class="ci-right">
                <p>$${itemTotal.toFixed(2)}</p>
            </div>
        `;

        orderItems.appendChild(itemDiv);
    });

    // Totals
    const tax = subtotal * 0.10;
    const delivery = 20.00;
    const total = subtotal + tax + delivery;

    // Display Totals
    document.getElementById("subtotal").innerText = `$${subtotal.toFixed(2)}`;
    document.getElementById("tax").innerText = `$${tax.toFixed(2)}`;
    document.getElementById("delivery").innerText = `$${delivery.toFixed(2)}`;
    document.getElementById("total").innerText = `$${total.toFixed(2)}`;
}

document.addEventListener("DOMContentLoaded", loadCheckout);


// ===============================
// Form Submit / Place Order
// ===============================
document.getElementById("checkout-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const payment = document.getElementById("payment").value;

    if (!name || !email || !phone || !address || !payment) {
        alert("Please fill out all fields.");
        return;
    }

    // Simulate order process
    alert("🎉 Order placed successfully!\nThank you for shopping with FitneZe.");

    // Clear cart
    localStorage.removeItem("cart");

    // Redirect to About page
    window.location.href = "About.html";
});
