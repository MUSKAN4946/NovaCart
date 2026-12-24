
/* ======================================
   NOVACART - MAIN JAVASCRIPT
====================================== */


/* ===== 1. PRODUCT SEARCH ===== */

const searchInput = document.getElementById("search");
const productCards = document.querySelectorAll(".product-card");
const noResults = document.getElementById("noResults");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const query = this.value.toLowerCase().trim();
        let visibleCount = 0;

        productCards.forEach(card => {
            const name = (card.dataset.name || "").toLowerCase();
            const category = (card.dataset.category || "").toLowerCase();

            const matches =
                name.includes(query) || category.includes(query);

            card.style.display = matches ? "" : "none";

            if (matches) {
                visibleCount++;
            }
        });

        if (noResults) {
            noResults.style.display =
                visibleCount === 0 ? "block" : "none";
        }
    });
}


/* ===== 2. DEMO SHOPPING CART ===== */

function getCart() {
    try {
        return JSON.parse(
            localStorage.getItem("novacart_cart") || "[]"
        );
    } catch (error) {
        return [];
    }
}

function addToCart(productId) {
    const cart = getCart();
    const id = String(productId);

    const existing = cart.find(item => String(item.id) === id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: id,
            quantity: 1
        });
    }

    localStorage.setItem("novacart_cart", JSON.stringify(cart));

    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    alert("Product added successfully! Cart items: " + totalItems);
}


/* ===== 3. LIGHT / DARK MODE ===== */

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
    const selectedTheme = theme === "dark" ? "dark" : "light";

    document.body.setAttribute("data-theme", selectedTheme);

    if (themeToggle) {
        themeToggle.textContent =
            selectedTheme === "dark" ? "☀" : "☾";

        themeToggle.setAttribute(
            "aria-label",
            selectedTheme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

        themeToggle.setAttribute(
            "title",
            selectedTheme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
        );
    }

    localStorage.setItem("novacart_theme", selectedTheme);
}

const savedTheme = localStorage.getItem("novacart_theme") || "light";

applyTheme(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        const currentTheme =
            document.body.getAttribute("data-theme");

        const nextTheme =
            currentTheme === "dark" ? "light" : "dark";

        applyTheme(nextTheme);
    });
}





/* ===== PASSWORD SHOW / HIDE EYE BUTTON ===== */

document.querySelectorAll('input[type="password"]').forEach(function (input) {
    const wrapper = document.createElement("div");
    wrapper.className = "password-wrapper";

    input.parentNode.insertBefore(wrapper, input);
    wrapper.appendChild(input);

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "password-toggle";
    toggle.textContent = "👁";
    toggle.setAttribute("aria-label", "Show password");
    toggle.setAttribute("title", "Show password");

    wrapper.appendChild(toggle);

    toggle.addEventListener("click", function () {
        const isPassword = input.type === "password";

        input.type = isPassword ? "text" : "password";
        toggle.textContent = isPassword ? "🙈" : "👁";
        toggle.setAttribute(
            "aria-label",
            isPassword ? "Hide password" : "Show password"
        );
        toggle.setAttribute(
            "title",
            isPassword ? "Hide password" : "Show password"
        );
    });
});
