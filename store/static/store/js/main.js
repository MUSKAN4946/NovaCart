// NovaCart product search

const searchInput = document.getElementById("search");
const productCards = document.querySelectorAll(".product-card");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", function () {
    const query = this.value.toLowerCase().trim();
    let visibleCount = 0;

    productCards.forEach(card => {
        const name = card.dataset.name;
        const category = card.dataset.category;

        const matches =
            name.includes(query) ||
            category.includes(query);

        card.style.display = matches ? "block" : "none";

        if (matches) visibleCount++;
    });

    noResults.style.display =
        visibleCount === 0 ? "block" : "none";
});


// Demo shopping cart using browser localStorage

function getCart() {
    return JSON.parse(localStorage.getItem("novacart_cart") || "[]");
}

function addToCart(productId) {
    const cart = getCart();
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    localStorage.setItem("novacart_cart", JSON.stringify(cart));

    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    alert("Product added successfully! Cart items: " + totalItems);
}