
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Display Cart
function displayCart() {

    let output = "";
    let total = 0;

    cart.forEach((item, index) => {

        let amount = item.price * item.quantity;
        total += amount;

        output += `
        <div class="card p-3 mb-3">

            <div class="row align-items-center">

                <div class="col-md-2">
                    <img src="${item.image}" width="100%" height="90">
                </div>

                <div class="col-md-3">
                    <h5>${item.name}</h5>
                    <p>Price: ₹${item.price}</p>
                </div>

                <div class="col-md-3">

                    <button class="btn btn-success"
                    onclick="changeQty(${index},-1)">-</button>

                    ${item.quantity}

                    <button class="btn btn-success"
                    onclick="changeQty(${index},1)">+</button>

                </div>

                <div class="col-md-2">
                    ₹${amount}
                </div>

                <div class="col-md-2">
                    <button class="btn btn-danger"
                    onclick="removeItem(${index})">
                    Remove
                    </button>
                </div>

            </div>

        </div>`;
    });

    if (cart.length === 0) {
        output = "<h4 class='text-center'>Cart is Empty!</h4>";
    }

    document.getElementById("cartItems").innerHTML = output;

    document.getElementById("total").innerText = total;
}


// Quantity
function changeQty(index, value) {

    cart[index].quantity += value;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
}


// Remove
function removeItem(index) {

    cart.splice(index, 1);

    saveCart();
}


// Save
function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}


// Place Order
document.getElementById("customerForm").addEventListener("submit", function(e) {

    e.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let name = document.getElementById("name").value;
    let city = document.getElementById("city").value;
    let mobile = document.getElementById("mobile").value;
    let shipping = document.getElementById("shipping").value;
    let billing = document.getElementById("billing").value;

    let total = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0);

    document.getElementById("orderResult").innerHTML = `

        <div class="card p-4 shadow">

            <h2 class="text-success text-center">
                Order Confirmed!
            </h2>

            <hr>

            <h4>Customer Details</h4>

            <p>Name: ${name}</p>
            <p>City: ${city}</p>
            <p>Mobile: ${mobile}</p>
            <p>Shipping Address: ${shipping}</p>
            <p>Billing Address: ${billing}</p>

            <hr>

            <h4>Products</h4>

            ${cart.map(item => `
                <p>${item.name} - ${item.quantity} x ₹${item.price}</p>
            `).join("")}

            <h3>Total: ₹${total}</h3>

        </div>
    `;

    cart = [];

    localStorage.setItem("cart", JSON.stringify(cart));

    document.getElementById("customerForm").reset();

    displayCart();

});

displayCart();
