
document.addEventListener("DOMContentLoaded", function () {

    // LOGIN ELEMENTS
    const loginForm = document.getElementById("loginForm");
    const password = document.getElementById("password");
    const showPassword = document.getElementById("showPassword");

    let isLoggedIn = false;

    /**
     * @type {{product: string, price: number, quantity: number}[]}
     */
    let cart = [];

    // SHOW LOGIN
    window.showLogin = function () {
        document.getElementById("loginModal").style.display = "flex";
    };

    // CLOSE LOGIN
    window.closeLogin = function () {
        document.getElementById("loginModal").style.display = "none";
    };

    // SHOW PASSWORD
    if (showPassword && password) {
        showPassword.addEventListener("change", function () {
            password.type = this.checked ? "text" : "password";
        });
    }

    // LOGIN FUNCTION
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const username =
                document.getElementById("username").value;

            const userPassword =
                document.getElementById("password").value;

            if (username === "admin" && userPassword === "12345") {

                isLoggedIn = true;

                document.getElementById("loginBtn").hidden = true;
                document.getElementById("logoutBtn").hidden = false;

                document.getElementById("loginMessage").textContent =
                    "Login successful! Welcome to Sweet Milk Tea!";

                setTimeout(function () {
                    closeLogin();
                    loginForm.reset();

                    if (password) {
                        password.type = "password";
                    }
                }, 1000);

            } else {

                document.getElementById("loginMessage").textContent =
                    "Invalid username or password!";

            }
        });
    }

    // LOGOUT FUNCTION
    window.logout = function () {

        isLoggedIn = false;

        document.getElementById("loginBtn").hidden = false;
        document.getElementById("logoutBtn").hidden = true;

        alert("You have successfully logged out!");

    };

    // ADD TO CART FUNCTION

    /**
     * @param {string} product
     * @param {number} price
     */
    window.addToCart = function (product, price) {

        if (!isLoggedIn) {
            alert("Please login first before ordering!");
            showLogin();
            return;
        }

        const existing = cart.find(function (item) {
            return item.product === product;
        });

        if (existing) {

            existing.quantity++;

        } else {

            cart.push({
                product: product,
                price: price,
                quantity: 1
            });

        }

        updateCart();

        alert(product + " added to cart!");

    };

    // UPDATE CART FUNCTION
    function updateCart() {

        const cartItems =
            document.getElementById("cartItems");

        const totalElement =
            document.getElementById("total");

        const cartCount =
            document.getElementById("cartCount");

        cartItems.innerHTML = "";

        let total = 0;
        let count = 0;

        if (cart.length === 0) {

            cartItems.innerHTML =
                "<p>Your cart is empty.</p>";

        }

        cart.forEach(function (item, index) {

            let subtotal = item.price * item.quantity;

            total += subtotal;
            count += item.quantity;

            cartItems.innerHTML += `
                <div class="cart-item">

                    <div>
                        <strong>${item.product}</strong>
                        <p>₱${item.price} x ${item.quantity}</p>
                        <p>Subtotal: ₱${subtotal}</p>
                    </div>

                    <div>
                        <button onclick="changeQuantity(${index}, 1)">+</button>

                        <button onclick="changeQuantity(${index}, -1)">-</button>

                        <button onclick="removeItem(${index})">Remove</button>
                    </div>

                </div>
            `;

        });

        totalElement.textContent = total;
        cartCount.textContent = count;

    }

    // CHANGE QUANTITY FUNCTION

    /**
     * @param {number} index
     * @param {number} amount
     */
    window.changeQuantity = function (index, amount) {

        if (!cart[index]) {
            return;
        }

        cart[index].quantity += amount;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }

        updateCart();

    };

    // REMOVE ITEM FUNCTION

    /**
     * @param {number} index
     */
    window.removeItem = function (index) {

        if (index < 0 || index >= cart.length) {
            return;
        }

        cart.splice(index, 1);

        updateCart();

    };

    // CHECKOUT FUNCTION
    window.checkout = function () {

        if (!isLoggedIn) {

            alert("Please login first!");
            showLogin();
            return;

        }

        if (cart.length === 0) {

            alert("Your cart is empty!");
            return;

        }

        const total = cart.reduce(function (sum, item) {

            return sum + (item.price * item.quantity);

        }, 0);

        alert(
            "Thank you for ordering at Sweet Milk Tea!\n" +
            "Your total is ₱" + total
        );

        cart = [];

        updateCart();

    };

    // INITIALIZE CART
    updateCart();

});
