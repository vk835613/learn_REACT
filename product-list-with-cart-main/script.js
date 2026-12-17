let cart = [];

const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
const cardCount = document.getElementById("card-count");
const cartEmpty = document.getElementById("cartEmpty");
const cartFilled = document.getElementById("cartFilled");
const cartItems = document.getElementById("cartItems");
const orderTotal = document.getElementById("orderTotal");

const preConfirmOrderBtn = document.getElementById("preConfirmOrderBtn");
const orderModal = document.getElementById("orderModal");
const closeBtn = document.getElementById("closeBtn");
const modalItems = document.getElementById("modalItems");
const modalOrderTotal = document.getElementById("modalOrderTotal");
const confirmOrderBtn = document.getElementById("confirmOrderBtn");

function resetProductCard(name) {

  const productCards = document.querySelectorAll(".product-card");
  productCards.forEach((card) => {

    const cardTitle = card.querySelector(".title").textContent.trim();
    if (cardTitle === name) {

      const imgDiv = card.querySelector(".img-div");
      const button = card.querySelector(".add-to-cart-btn");
      imgDiv.classList.remove("active");
      button.classList.remove("active");
      button.innerHTML = `
        <img src="./assets/images/icon-add-to-cart.svg" alt="">
        Add to Cart
      `;
    }
  });
}

function updateCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cardCount.textContent = totalItems;

  if (cart.length === 0) {
    cartEmpty.classList.remove("hidden");
    cartFilled.classList.add("hidden");
    cartItems.innerHTML = "";
    orderTotal.textContent = "$0.00";
    return;
  }

  cartEmpty.classList.add("hidden");
  cartFilled.classList.remove("hidden");
  cartItems.innerHTML = "";

  let totalCost = 0;

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    totalCost += itemTotal;

    const cartItemEl = document.createElement("div");
    cartItemEl.classList.add("cart-item");
    cartItemEl.innerHTML = `
      <div class="cart-item-info">
        <h4 class="cart-item-title">${item.name}</h4>
        <div class="cart-item-meta">
          <span class="cart-item-qty">${item.quantity}x</span>
          <span class="cart-item-price">@ $${item.price.toFixed(2)}</span>
          <span class="cart-item-total">$${itemTotal.toFixed(2)}</span>
        </div>
      </div>
      <button type="button" class="remove-item-btn" aria-label="Remove ${item.name}">
        <img src="./assets/images/icon-remove-item.svg" alt="">
      </button>
    `;

    const removeBtn = cartItemEl.querySelector(".remove-item-btn");
    removeBtn.addEventListener("click", () => {
      cart = cart.filter((cartItem) => cartItem.name !== item.name);
      resetProductCard(item.name);
      updateCart();
    });

    cartItems.appendChild(cartItemEl);
  });

  orderTotal.textContent = `$${totalCost.toFixed(2)}`;
}

function setActiveCard(card, button, item) {
  const imgDiv = card.querySelector(".img-div");

  imgDiv.classList.add("active");
  button.classList.add("active");

  button.innerHTML = `
    <span class="qty-btn decrement-btn">
      <img src="./assets/images/icon-decrement-quantity.svg" alt="Decrease quantity">
    </span>
    <span class="qty-value">${item.quantity}</span>
    <span class="qty-btn increment-btn">
      <img src="./assets/images/icon-increment-quantity.svg" alt="Increase quantity">
    </span>
  `;

  const decrementBtn = button.querySelector(".decrement-btn");
  const incrementBtn = button.querySelector(".increment-btn");
  const qtyValue = button.querySelector(".qty-value");

  incrementBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    item.quantity += 1;
    qtyValue.textContent = item.quantity;
    updateCart();
  });

  decrementBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    item.quantity -= 1;

    if (item.quantity > 0) {
      qtyValue.textContent = item.quantity;
    } else {
      cart = cart.filter((cartItem) => cartItem.name !== item.name);
      resetProductCard(item.name);
    }

    updateCart();
  });
}

function closeModal() {
  orderModal.classList.add("hidden");
  document.body.classList.remove("modal-open");
}

addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");

    const name = card.querySelector(".title").textContent.trim();
    const priceText = card.querySelector(".price").textContent;
    const price = parseFloat(priceText.replace("$", ""));
    const image = card.querySelector(".img-div img").getAttribute("src");

    const existingItem = cart.find((item) => item.name === name);

    if (!existingItem) {
      const newItem = {
        name: name,
        price: price,
        image: image,
        quantity: 1
      };
      cart.push(newItem);
      setActiveCard(card, button, newItem);
      updateCart();
    }
  });
});

preConfirmOrderBtn.addEventListener("click", () => {
  if (cart.length === 0) return;

  modalItems.innerHTML = "";

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;

    const modalItemEl = document.createElement("div");
    modalItemEl.classList.add("modal-item");
    modalItemEl.innerHTML = `
      <div class="modal-item-left">
        <img src="${item.image}" alt="${item.name}" class="modal-item-img">
        <div class="modal-item-info">
          <h4 class="modal-item-title">${item.name}</h4>
          <div class="modal-item-meta">
            <span class="modal-item-qty">${item.quantity}x</span>
            <span class="modal-item-price">@ $${item.price.toFixed(2)}</span>
          </div>
        </div>
      </div>
      <span class="modal-item-total">$${itemTotal.toFixed(2)}</span>
    `;

    modalItems.appendChild(modalItemEl);
  });

  modalOrderTotal.textContent = orderTotal.textContent;
  orderModal.classList.remove("hidden");
  document.body.classList.add("modal-open");

});

closeBtn.addEventListener("click", closeModal);

orderModal.addEventListener("click", (e) => {
  if (e.target === orderModal) {
    closeModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !orderModal.classList.contains("hidden")) {
    closeModal();
  }
});

confirmOrderBtn.addEventListener("click", () => {

  const orderSummary = cart.map((item)=>({
    
      name:item.name,
      price: item.price,
      quantity: item.quantity,
      totalPay: `${(item.price * item.quantity).toFixed(2)}`
  }));

  console.log(orderSummary);

  cart = [];
  const productCards = document.querySelectorAll(".product-card");
  productCards.forEach((card) => {
    const cardTitle = card.querySelector(".title").textContent.trim();
    resetProductCard(cardTitle);
  });

  updateCart();
  closeModal();
});

