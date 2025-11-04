const productNameInput = document.getElementById("product-name");
const productPriceInput = document.getElementById("product-price");
const addProductButton = document.getElementById("add-product");
const cart = document.getElementById("cart");
const totalPriceSpan = document.getElementById("total-price");

let totalPrice = 0;

// Function to update the total price
function updateTotalPrice(productprice) {
  totalPrice += parseFloat(productprice);

  totalPriceSpan.textContent = totalPrice.toFixed(2);
}

// Function to remove an item
function removeItem(event) {
  const item = event.target.closest("li");
  const price = parseFloat(item.dataset.price);
  updateTotalPrice(-price);
  item.remove();
}

addProductButton.addEventListener("click", () => {
  let productText = productNameInput.value;
  let productprice = productPriceInput.value;

  parseFloat(productprice);

  if (
    productText === "" ||
    productprice === "" ||
    !isFinite(productprice) ||
    isNaN(productprice)
  ) {
    alert("Please fill out all fields!");
    return;
  }

  let productItem = document.createElement("li");
  productItem.innerHTML = `${productText} - $${productprice} <button class="remove">Remove</button>`;

  //Store price as a custom data attribute

  productItem.dataset.price = productprice;

  // // Add item to cart
  cart.appendChild(productItem);


//Update total
  updateTotalPrice(productprice);

  productNameInput.value = "";
  productPriceInput.value = "";
});

cart.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove")) {
    let itemToRemove = event.target.closest("li");

    const price = parseFloat(itemToRemove.dataset.price);

    updateTotalPrice(-price);

    itemToRemove.remove();
  }
});
