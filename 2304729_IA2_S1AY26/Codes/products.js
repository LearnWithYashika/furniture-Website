// =======================
// PRODUCT DATA
// =======================

const products = [
    {
        name: "Square Coffee Table",
        category: "Coffee Table",
        price: 500,
        oldPrice: 750,
        image: "/Assets/erasebg-transformed.png",
        color: "brown",
        availability: "in-stock",
        rating: 5,
        description: "A modern square coffee table perfect for living rooms."
    },
    {
        name: "Fancy Bottle Holder",
        category: "Center Table",
        price: 55.55,
        oldPrice: null,
        image: "/Assets/erasebg-transformed (1).png",
        color: "orange",
        availability: "in-stock",
        rating: 4,
        description: "Elegant bottle holder for your dining or bar area."
    },
    {
        name: "Round Shape Coach",
        category: "Sofa",
        price: 499.99,
        oldPrice: null,
        image: "/Assets/erasebg-transformed (2).png",
        color: "grey",
        availability: "coming-soon",
        rating: 4,
        description: "Comfortable round-shaped coach for living rooms."
    },
    {
        name: "Oval Center Table",
        category: "Center Table",
        price: 848.22,
        oldPrice: null,
        image: "/Assets/erasebg-transformed (3).png",
        color: "black",
        availability: "in-stock",
        rating: 5,
        description: "Stylish oval center table made of solid wood."
    },
    {
        name: "Chair",
        category: "Chair",
        price: 55.13,
        oldPrice: 92.13,
        image: "/Assets/erasebg-transformed (4).png",
        color: "white",
        availability: "in-stock",
        rating: 3,
        description: "Comfortable chair for dining or study."
    },
    {
        name: "Dining Table 6 Chairs",
        category: "Dining Table",
        price: 1200,
        oldPrice: null,
        image: "/Assets/erasebg-transformed (11).png",
        color: "brown",
        availability: "in-stock",
        rating: 5,
        description: "Elegant dining set with 6 matching chairs."
    },
    {
        name: "Leather Chair",
        category: "Sofa",
        price: 890.44,
        oldPrice: null,
        image: "/Assets/erasebg-transformed (6).png",
        color: "black",
        availability: "in-stock",
        rating: 5,
        description: "Premium leather chair for living room comfort."
    },
    {
        name: "Carved Chair",
        category: "Chair",
        price: 450,
        oldPrice: 599.99,
        image: "/Assets/erasebg-transformed (7).png",
        color: "brown",
        availability: "coming-soon",
        rating: 4,
        description: "Beautifully carved wooden chair."
    },
    {
        name: "Bed",
        category: "Bed",
        price: 950.22,
        oldPrice: 1476.67,
        image: "/Assets/erasebg-transformed (10).png",
        color: "white",
        availability: "in-stock",
        rating: 5,
        description: "Comfortable king-size bed with modern design."
    },
    {
        name: "Oval Dining Table",
        category: "Dining Table",
        price: 999.99,
        oldPrice: null,
        image: "/Assets/erasebg-transformed (5).png",
        color: "brown",
        availability: "in-stock",
        rating: 4,
        description: "Spacious oval dining table for family meals."
    },
    {
        name: "One Seat Sofa",
        category: "Sofa",
        price: 645.28,
        oldPrice: null,
        image: "/Assets/erasebg-transformed (9).png",
        color: "grey",
        availability: "coming-soon",
        rating: 3,
        description: "Compact one-seat sofa, perfect for apartments."
    },
    {
        name: "Table",
        category: "Center Table",
        price: 500,
        oldPrice: 750,
        image: "/Assets/erasebg-transformed (13).png",
        color: "white",
        availability: "in-stock",
        rating: 4,
        description: "Simple and elegant center table."
    },
    {
        name: "Sofa Pair",
        category: "Sofa",
        price: 1500,
        oldPrice: null,
        image: "/Assets/erasebg-transformed (8).png",
        color: "black",
        availability: "in-stock",
        rating: 5,
        description: "Pair of stylish sofas for living room."
    },
    {
        name: "Circular Coach",
        category: "Sofa",
        price: 950,
        oldPrice: 1000,
        image: "/Assets/erasebg-transformed (12).png",
        color: "white",
        availability: "coming-soon",
        rating: 4,
        description: "Modern circular coach for large spaces."
    }
];

// =======================
// CATEGORY DATA
// =======================

const categories = ["Coffee Table", "Center Table", "Bed", "Dining Table", "Chair", "Sofa"];

// =======================
// RENDER CATEGORIES
// =======================

function renderCategories() {
    const list = document.getElementById("category-list");
    list.innerHTML = "";

    categories.forEach(cat => {
        const count = products.filter(p => p.category === cat).length;

        const li = document.createElement("li");
        li.innerHTML = `
            ${cat}
            <br>
            <small>${count} result${count !== 1 ? "s" : ""}</small>
        `;
        list.appendChild(li);
    });
}

// =======================
// RENDER PRODUCTS
// =======================

function renderProducts() {
    const grid = document.getElementById("product-grid");
    grid.innerHTML = "";

    products.forEach(prod => {
        const div = document.createElement("div");
        div.className = "product-image";

        div.innerHTML = `
            <img src="${prod.image}" alt="${prod.name}">
            <p>${prod.name}</p>
            <p class="description">${prod.description}</p>
            <p class="price">
                $${prod.price.toFixed(2)}
                ${prod.oldPrice ? `<s>$${prod.oldPrice}</s>` : ""}
            </p>

            <div class="button-group">
                <button class="add-to-cart">Add to Cart</button>
                <button class="buy-now">Buy Now</button>
            </div>
        `;

        // Add to cart button
        div.querySelector(".add-to-cart").addEventListener("click", () => {
            addToCart(prod);
        });

        grid.appendChild(div);
    });

    document.getElementById("product-count").textContent = `Showing ${products.length} products`;
}

// =======================
// ADD TO CART FUNCTION
// =======================

function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(item => item.name === product.name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: product.name,
            image: product.image,
            price: product.price,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
}

// =======================
// INITIALIZE PAGE
// =======================

renderCategories();
renderProducts();
