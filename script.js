const app = document.getElementById("app");

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg",
        description: "High quality wireless headphones."
    },
    {
        id: 2,
        name: "Gaming Mouse",
        price: 799,
        image: "https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg",
        description: "Smooth and fast gaming mouse."
    },
    {
        id: 3,
        name: "Mechanical Keyboard",
        price: 2499,
        image: "https://images.pexels.com/photos/1772123/pexels-photo-1772123.jpeg",
        description: "Comfortable mechanical keyboard."
    }
];

let cart = [];

function renderHome() {
    app.innerHTML = `
        <h1>Welcome to ShopEasy</h1>
        <p>Your simple E-Commerce Product Catalog.</p>
        <a href="#/products">View Products</a>
    `;
}

function renderProducts() {
    app.innerHTML = "<h1>Products</h1>";

    products.forEach(product => {
        app.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <h2>${product.name}</h2>
                <p><strong>Price:</strong> ₹${product.price}</p>
                <p>${product.description}</p>

                <a href="#/product/${product.id}">
                    View Details
                </a>

                <br><br>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function renderProductDetails(id) {

    const product = products.find(
        p => p.id == id
    );

    app.innerHTML = `
        <div class="product">

            <img src="${product.image}" alt="${product.name}">

            <h1>${product.name}</h1>

            <p><strong>Price:</strong> ₹${product.price}</p>

            <p>${product.description}</p>

            <button onclick="addToCart(${product.id})">
                Add To Cart
            </button>

            <br><br>

            <a href="#/products">
                Back To Products
            </a>

        </div>
    `;
}

function renderCart() {

    app.innerHTML = "<h1>Your Cart</h1>";

    if (cart.length === 0) {

        app.innerHTML += `
            <p>Your cart is empty.</p>
        `;

        return;
    }

    cart.forEach(item => {

        app.innerHTML += `
            <div class="product">

                <h2>${item.name}</h2>

                <p>
                    Price: ₹${item.price}
                </p>

            </div>
        `;
    });
}

function addToCart(id) {

    const product = products.find(
        p => p.id == id
    );

    cart.push(product);

    alert(product.name + " added to cart!");
}

function router() {

    const route = window.location.hash;

    if (
        route === "#/home" ||
        route === ""
    ) {

        renderHome();

    } else if (
        route === "#/products"
    ) {

        renderProducts();

    } else if (
        route.startsWith("#/product/")
    ) {

        const id = route.split("/")[2];

        renderProductDetails(id);

    } else if (
        route === "#/cart"
    ) {

        renderCart();

    } else {

        renderHome();
    }
}

window.addEventListener(
    "hashchange",
    router
);

router();