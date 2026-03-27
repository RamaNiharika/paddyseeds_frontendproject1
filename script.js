const seeds = [
  {
    name: "IR64",
    price: 1200,
    img: "https://www.commodityonline.com/leads/2024/11/original_thumb_1730958176_lead_672c5360981b0_.webp"
  },
  {
    name: "BPT 5204",
    price: 1500,
    img: "https://5.imimg.com/data5/SELLER/Default/2023/7/324896279/VA/ET/ZQ/71352843/bpt5204-1-.jpg"
 },
  {
    name: "MTU 1010",
    price: 1100,
    img: "https://www.mystore.in/s/62ea2c599d1398fa16dbae0a/g/68074fc31a23b9a038b869c8/photo-2025-04-21-13-46-05-1--640x640.jpg"
  },
  {
    name: "Swarna",
    price: 1700,
    img: "https://5.imimg.com/data5/ANDROID/Default/2024/10/461106346/FQ/PN/MT/160154575/product-jpeg-1000x1000.jpg"
  }
];

let cart = [];

const dataDiv = document.getElementById("data");
const cartItemsDiv = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const totalAmount = document.getElementById("totalAmount");

// Show products
function displaySeeds(list) {
  let output = "";

  list.forEach((seed) => {
    output += `
      <div class="card">
        <img src="${seed.img}">
        <h3>${seed.name}</h3>
        <p>₹${seed.price}</p>
        <button onclick='addToCart(${JSON.stringify(seed)})'>🛒 Add</button>
      </div>
    `;
  });

  dataDiv.innerHTML = output;
}

// Add
function addToCart(seed) {
  cart.push(seed);
  updateCart();
}

// Remove
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// Update cart
function updateCart() {
  cartCount.innerText = "Cart: " + cart.length + " items";

  let total = 0;
  let itemsHTML = "";

  cart.forEach((item, index) => {
    total += item.price;

    itemsHTML += `
      <div class="cart-item">
        <h4>${item.name}</h4>
        <p>₹${item.price}</p>
        <button onclick="removeFromCart(${index})">❌ Remove</button>
      </div>
    `;
  });

  totalAmount.innerText = "Total: ₹" + total;
  cartItemsDiv.innerHTML = itemsHTML;
}

// Search
document.getElementById("search").addEventListener("keyup", function () {
  let value = this.value.toLowerCase();

  let filtered = seeds.filter(seed =>
    seed.name.toLowerCase().includes(value)
  );

  displaySeeds(filtered);
});

// Initial load
displaySeeds(seeds);