const productNameInput = document.getElementById("product-name");
const productPriceInput = document.getElementById("product-price");
const addProductButton = document.getElementById("add-product");
const cart = document.getElementById("cart");
const totalPriceSpan = document.getElementById("total-price");
let quantityAdj = document.getElementById("quantityAdj");

let totalPrice = 0;

// Function to update the total price
function updateTotalPrice(productprice) {
  totalPrice += parseFloat(productprice);

  totalPriceSpan.textContent = totalPrice.toFixed(2);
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

  //Creating cart item and setting the innerHTML

  let productItem = document.createElement("li");
  productItem.innerHTML = `${productText} - $${productprice}<p class="quantity">Qty:<input type="number" id="quantityAdj"></p> <button class="remove">Remove</button>`;

  //Store price as a custom data attribute

  productItem.dataset.price = productprice;

  // // Add item to cart
  cart.appendChild(productItem);

  //Update total
  updateTotalPrice(productprice);

  //Clears Input fields
  productNameInput.value = "";
  productPriceInput.value = "";
});

//Removing items from cart and subtracting price from total

cart.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove")) {
    let itemToRemove = event.target.closest("li");

    const price = parseFloat(itemToRemove.dataset.price);

    updateTotalPrice(-price);

    itemToRemove.remove();
  }
});
