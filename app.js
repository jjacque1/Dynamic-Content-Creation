const productNameInput = document.getElementById("product-name");
const productPriceInput = document.getElementById("product-price");
const addProductButton = document.getElementById("add-product");
const cart = document.getElementById("cart");
const totalPriceSpan = document.getElementById("total-price");

let totalPrice = 0;

// Function to update the total price
function calcTotalPrice() {
  let sum = 0;
  cart.querySelectorAll("li").forEach((item) => {
    const price = parseFloat(item.dataset.price);
    const qty = parseInt(item.querySelector(".quantityAdj").value);
    sum += price * qty;
  });
  totalPrice = sum;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}

//Add products to cart

addProductButton.addEventListener("click", () => {
  let productText = productNameInput.value;
  let productprice = parseFloat(productPriceInput.value);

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
  productItem.innerHTML = `${productText} - $${productprice}<p class="quantity">Qty:<input type="number" class="quantityAdj"></p> <button class="remove">Remove</button>`;

  //Store price as a custom data attribute

  productItem.dataset.price = productprice;

  // // Add item to cart
  cart.appendChild(productItem);

  const qtyInput = productItem.querySelector(".quantityAdj");
  qtyInput.addEventListener("change", () => {
    if (qtyInput < 1) {
      qtyInput.value = 1;
    }

    calcTotalPrice();
  });

  //Clears Input fields
  productNameInput.value = "";
  productPriceInput.value = "";
});

//Removing items from cart and subtracting price from total

cart.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove")) {
    let itemToRemove = event.target.closest("li");

    itemToRemove.remove();
    calcTotalPrice();
  }
});
