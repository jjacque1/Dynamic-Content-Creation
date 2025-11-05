// Get references to all the important HTML elements by their IDs

const productNameInput = document.getElementById("product-name"); // Input for product name
const productPriceInput = document.getElementById("product-price"); // Input for product price
const addProductButton = document.getElementById("add-product"); // Button to add product to cart
const cart = document.getElementById("cart"); // <ul> element that holds all cart items
const totalPriceSpan = document.getElementById("total-price"); // <span> element to display total price

// ------------------ ADD PRODUCTS TO CART ------------------

addProductButton.addEventListener("click", () => {
  // Get values from input fields
  let productText = productNameInput.value; // The product name typed by user
  let productprice = parseFloat(productPriceInput.value); // Convert product price to a number (float)

  //validate input

  if (
    productText === "" || // Check if product name is empty
    productprice === "" || // Check if price is empty
    !isFinite(productprice) || // Check if price is a finite number (A finite number refers to a numerical value that is countable and has a definite end)
    isNaN(productprice) // Check if price is not a number (invalid)
  ) {
    alert("Please fill out all fields!"); // Show an alert if validation fails
    return; // Stop the function if inputs are invalid
  }

  // Create a new list item (<li>) for the product
  let productItem = document.createElement("li");

  // Add HTML content inside the new list item
  // Includes the product name, price, quantity input, and remove button

  productItem.innerHTML = `${productText} - $${productprice}<p class="quantity">Qty:<input type="number" class="quantityAdj"></p> <button class="remove">Remove</button>`;

  // Store the product price as a custom data attribute on the <li> (can be accessed later)
  productItem.dataset.price = productprice;

  // Add the new <li> (product item) into the cart <ul>
  cart.appendChild(productItem);

  // Get the quantity input element inside the newly created list item
  const qtyInput = productItem.querySelector(".quantityAdj");

  // Add an event listener to handle when the quantity value changes
  qtyInput.addEventListener("change", () => {
    // Ensure the quantity cannot go below 1
    if (qtyInput < 1) {
      qtyInput.value = 1;
    }

    // Recalculate the total price whenever the quantity is changed
    calcTotalPrice();
  });

  // Clear the input fields after adding a product
  productNameInput.value = "";
  productPriceInput.value = "";
});

// ------------------ CALCULATE TOTAL PRICE ------------------

let totalPrice = 0; // Initialize total price variable

// Function to calculate and update total price in the cart
function calcTotalPrice() {
  let sum = 0; // Variable to hold running total

  // Loop through each <li> (product item) in the cart
  cart.querySelectorAll("li").forEach((li) => {
    const price = parseFloat(li.dataset.price); // Get price from the data attribute
    const qty = parseInt(li.querySelector(".quantityAdj").value); // Get quantity value from input
    sum += price * qty; // Add product of price * quantity to total
  });

  // Display total price in the <span> element (rounded to 2 decimal places)
  totalPriceSpan.textContent = sum.toFixed(2);

  // calcTotalPrice(); => calling the calcTotalPrice() makes the total static when item is removed so!
}

// ------------------ REMOVE ITEM FROM CART ------------------
cart.addEventListener("click", (event) => {
  // Check if the clicked element is a "Remove" button
  if (event.target.classList.contains("remove")) {
    // Find the parent <li> (the item to remove)
    let itemToRemove = event.target.closest("li");
    // Remove the item from the cart
    itemToRemove.remove();

    // Recalculate total price after removal
    calcTotalPrice(); //=> calling the calTotalPrice() here ensures that the total price updates when item is removed.
  }
});
