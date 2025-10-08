const products = {
  fruits: [
    { name: 'Apple', price: 100, discount: 20, img: 'assets/apple.jpg' },
    { name: 'Banana', price: 50, discount: 10, img: 'assets/banana.jpg' }
  ],
  vegetables: [
    { name: 'Carrot', price: 40, discount: 25, img: 'assets/carrot.jpg' },
    { name: 'Tomato', price: 30, discount: 15, img: 'assets/tomato.jpg' }
  ],
  dairy: [
    { name: 'Milk', price: 60, discount: 10, img: 'assets/milk.jpg' },
    { name: 'Cheese', price: 120, discount: 30, img: 'assets/cheese.jpg' }
  ]
};


const urlParams = new URLSearchParams(window.location.search);
const type = urlParams.get('type');

if (type && products[type]) {
  function renderProducts(filterText = "", priceRange = "") {
  const list = document.getElementById('product-list');
  list.innerHTML = "";

  products[type].forEach(item => {
    const discountedPrice = item.price - (item.price * item.discount) / 100;

    const matchSearch = item.name.toLowerCase().includes(filterText.toLowerCase());
    const matchPrice =
      !priceRange ||
      (priceRange === "0-50" && discountedPrice <= 50) ||
      (priceRange === "51-100" && discountedPrice > 50 && discountedPrice <= 100) ||
      (priceRange === "101-200" && discountedPrice > 100);

    if (matchSearch && matchPrice) {
      const div = document.createElement('div');
      div.className = 'product';
      div.innerHTML = `
        <div class="discount-badge">${item.discount}% OFF</div>
        <h3>${item.name}</h3>
        <p>
          <span class="original-price">₹${item.price}</span>
          <span class="discounted-price">₹${discountedPrice.toFixed(0)}</span>
        </p>
        <button onclick="addToCart('${item.name}', ${discountedPrice.toFixed(0)})">Add to Cart</button>
      `;
      list.appendChild(div);
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();

  document.getElementById("search").addEventListener("input", () => {
    const text = document.getElementById("search").value;
    const range = document.getElementById("price-filter").value;
    renderProducts(text, range);
  });

  document.getElementById("price-filter").addEventListener("change", () => {
    const text = document.getElementById("search").value;
    const range = document.getElementById("price-filter").value;
    renderProducts(text, range);
  });
});

}
<script>
  const images = document.querySelectorAll(".carousel-image");
  let index = 0;

  function showNextImage() 
  {
    images[index].classList.remove("active");
    index = (index + 1) % images.length;
    images[index].classList.add("active");
  }

  setInterval(showNextImage, 3000); // Change every 3 seconds
</script>



function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push({ name, price });
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${name} added to cart!`);
}

function addToCart(product) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push(product);
  localStorage.setItem('cart', JSON.stringify(cart));

  // ✅ Show 'Added to Cart' alert (optional)
  alert(`${product.name} added to cart!`);

  // OR show a message on page without alert
  const msg = document.createElement("p");
  msg.textContent = `${product.name} added to cart!`;
  msg.className = "added-msg";
  document.body.appendChild(msg);
  setTimeout(() => msg.remove(), 2000); // remove after 2 seconds
}

