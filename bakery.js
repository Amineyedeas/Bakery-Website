let names = ["Olive and Rosemary Boule", "Salted Butter Bread", "Seeded Dark Rye",
             "Pillowy Milk Loaves", "Country Sourdough", "Épi de Blé Baguette"];
let prices = [3, 2.5, 2, 3.5, 3, 1.5];

let quantities = [0, 0, 0, 0, 0, 0];
let payment = "Cash";

function addToCart(i) {
  quantities[i] = quantities[i] + 1;
  document.getElementById("orderMessage").className = "message";
  showCart();
}

function removeOne(i) {
  quantities[i] = quantities[i] - 1;
  showCart();
}

function showCart() {
  let html = "";
  let count = 0;
  let subtotal = 0;

  for (let i = 0; i < names.length; i++) {
    if (quantities[i] > 0) {
      count = count + quantities[i];
      subtotal = subtotal + prices[i] * quantities[i];
      html += '<div class="cart-item">' +
        '<strong>' + names[i] + '</strong>' +
        '<div class="qty-controls">' +
        '<button onclick="removeOne(' + i + ')">-</button>' +
        '<span>' + quantities[i] + '</span>' +
        '<button onclick="addToCart(' + i + ')">+</button>' +
        '</div></div>';
    }
  }

  if (count == 0) {
    html = '<div class="empty-box">Your cart is empty.</div>';
  }

  document.getElementById("cartItems").innerHTML = html;
  document.getElementById("cartBadge").innerHTML = count;
  document.getElementById("subtotalText").innerHTML = subtotal.toFixed(3) + " TND";
  document.getElementById("totalText").innerHTML = (subtotal + 5).toFixed(3) + " TND";
}

function filterBreads(category, button) {
  let cards = document.querySelectorAll(".bread-card");
  for (let i = 0; i < cards.length; i++) {
    if (category == "All" || cards[i].dataset.category == category) {
      cards[i].style.display = "";
    } else {
      cards[i].style.display = "none";
    }
  }
  makeActive(".filter-btn", button);
}

function choosePayment(method, button) {
  payment = method;
  makeActive(".payment-btn", button);
}

function makeActive(selector, button) {
  let buttons = document.querySelectorAll(selector);
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  button.classList.add("active");
}

function openDrawer(id) {
  closeDrawers();
  document.getElementById(id).classList.add("open");
  document.getElementById("backdrop").classList.add("open");
  document.body.classList.add("no-scroll");
}

function closeDrawers() {
  document.getElementById("storyDrawer").classList.remove("open");
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("backdrop").classList.remove("open");
  document.body.classList.remove("no-scroll");
}

function placeOrder() {
  let phone = document.getElementById("phoneInput").value.trim();
  let email = document.getElementById("emailInput").value.trim();
  let address = document.getElementById("addressInput").value.trim();
  let message = document.getElementById("orderMessage");
  let total = document.getElementById("totalText").innerHTML;

  if (document.getElementById("cartBadge").innerHTML == "0") {
    message.className = "message error";
    message.innerHTML = "Please add at least one bread to your cart.";
  } else if (phone == "" || !email.includes("@") || address == "") {
    message.className = "message error";
    message.innerHTML = "Please fill in your phone, a valid email and your address.";
  } else {
    message.className = "message success";
    message.innerHTML = "Order confirmed! Total: " + total + " (" + payment + ").";
    quantities = [0, 0, 0, 0, 0, 0];
    document.getElementById("checkoutForm").reset();
    showCart();
  }
}

showCart();
