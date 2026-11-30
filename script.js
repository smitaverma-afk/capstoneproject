const foods = [
    {
        id: 1,
        name: "Cheese Pizza",
        category: "Pizza",
        price: 249,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
        description: "Delicious cheesy pizza with fresh toppings."
    },
    {
        id: 2,
        name: "Classic Burger",
        category: "Burger",
        price: 149,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
        description: "Juicy burger with fresh vegetables."
    },
    {
        id: 3,
        name: "Italian Pasta",
        category: "Pasta",
        price: 199,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
        description: "Creamy pasta with delicious Italian sauce."
    },
    {
        id: 4,
        name: "Chocolate Cake",
        category: "Dessert",
        price: 129,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
        description: "Rich and soft chocolate cake."
    },
    {
        id: 5,
        name: "Pepperoni Pizza",
        category: "Pizza",
        price: 299,
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600",
        description: "Classic pizza with delicious toppings."
    },
    {
        id: 6,
        name: "Cheese Burger",
        category: "Burger",
        price: 179,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600",
        description: "A tasty burger loaded with cheese."
    }
];

// Cart array
let cart = [];

// HTML elements
const foodContainer = document.getElementById("foodContainer");
const cartButton = document.getElementById("cartButton");
const cartSidebar = document.getElementById("cartSidebar");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");

// Display food items
function displayFoods(category = "All") {

    foodContainer.innerHTML = "";

    const filteredFoods = category === "All"
        ? foods
        : foods.filter(food => food.category === category);

    filteredFoods.forEach(food => {

        const foodCard = document.createElement("div");
        foodCard.className = "food-card";

        foodCard.innerHTML = `
            <img src="${food.image}" alt="${food.name}">

            <div class="food-info">
                <h3>${food.name}</h3>

                <p>${food.description}</p>

                <div class="food-bottom">
                    <span class="price">₹${food.price}</span>

                    <button class="add-btn"
                        onclick="addToCart(${food.id})">
                        <i class="fa-solid fa-plus"></i>
                        Add
                    </button>
                </div>
            </div>
        `;

        foodContainer.appendChild(foodCard);
    });
}

// Add food to cart
function addToCart(id) {

    const food = foods.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    updateCart();
}

// Increase or decrease quantity
function changeQuantity(id, change) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    updateCart();
}

// Remove item from cart
function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();
}

// Update cart
function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty!
            </p>
        `;

    }

    cart.forEach(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">
                <h4>${item.name}</h4>

                <p>₹${item.price * item.quantity}</p>

                <div class="quantity">

                    <button onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                </div>
            </div>

            <button class="remove-btn"
                onclick="removeFromCart(${item.id})"
                aria-label="Remove ${item.name}">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;

        cartItems.appendChild(cartItem);
    });

    cartCount.textContent = count;
    cartTotal.textContent = `₹${total}`;
}

// Open cart
function openCart() {
    cartSidebar.classList.add("open");
    overlay.classList.add("show");
}

// Close cart
function hideCart() {
    cartSidebar.classList.remove("open");
    overlay.classList.remove("show");
}

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", hideCart);
overlay.addEventListener("click", hideCart);

// Category filtering
const categoryButtons = document.querySelectorAll(".category-btn");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayFoods(button.dataset.category);
    });

});

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

// Checkout
checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is empty! Please add some food.");
        return;
    }

    alert("Thank you for your order! Your demo order has been placed.");

    cart = [];

    updateCart();

    hideCart();
});

// Initial display
displayFoods();
updateCart();