let fruits = [
  {
    id: 1,
    name: "Fresh Apple",
    price: 150,
    image: "https://th.bing.com/th/id/OIP.75HEA31C9NBDvBv1_US3hQHaHa?w=193&h=193&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    id: 2,
    name: "Fresh orange",
    price: 100,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOxQXqu4DIElkzj75Umyg50dUBwJ6H3SQrhRxx6u0CwA&s=10"
  },
  {
    id: 3,
    name: "Banana",
    price: 80,
    image:"https://th.bing.com/th/id/OIP.EuddgSpwlMhONCKktjqhzwHaHa?w=184&h=184&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  

];

let vegetables = [
  {
    id: 5,
    name: "Tomato",
    price: 40,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsIFU6zCWiqFd03mreO1rZfO1lmmU6fuZeMPZADhpQcA&s=10"
  },
  {
    id: 6,
    name: "Carrot",
    price: 60,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaPfMERxYYkpsOJr01yTF3RKNlDQroy3nuLevX10I8Qg&s=10" 


  },
  {
    id: 7,
    name: "Broccoli",
    price: 90,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiqHhumEhOoFJEd2s0v9Z-3Ov2h6pGnvgjYTWjClwOiw&s=10"
  },
  
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Display Products
function displayProducts(products, elementId) {
  let output = "";

  products.forEach((product) => {
    output += `
        <div class="col-md-4 col-sm-6">

            <div class="product-card">

                <img src="${product.image}">

                <h5>${product.name}</h5>

                <p>₹${product.price}</p>

                <button class="btn btn-success"
                onclick="addToCart(${product.id})">

                    Add To Cart

                </button>

            </div>

        </div>
        `;
  });

  document.getElementById(elementId).innerHTML = output;
}

// Add Products
function addToCart(id) {
  let allProducts = [...fruits, ...vegetables];

  let product = allProducts.find((item) => item.id === id);

  let existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  alert(product.name + " Added To Cart!");
}

// Cart Count
function updateCartCount() {
  let count = cart.reduce((total, item) => total + item.quantity, 0);

  document.getElementById("cartCount").innerText = count;
}

// Display
displayProducts(fruits, "fruitProducts");

displayProducts(vegetables, "vegetableProducts");

updateCartCount();
