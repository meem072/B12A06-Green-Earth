// Add to cart functionality
const buttons = document.querySelectorAll(".tree-card button");
const cartList = document.getElementById("cart-list");
const cartTotal = document.getElementById("cart-total");

let total = 0;

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const treeName = btn.previousElementSibling.textContent;
    const li = document.createElement("li");
    li.textContent = treeName;
    cartList.appendChild(li);

    total++;
    cartTotal.textContent = total;
  });
});

// Handle form submission
document.getElementById("tree-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you for your donation!");
  this.reset();
});


buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const treeName = btn.previousElementSibling.textContent;
    const li = document.createElement("li");
    li.textContent = treeName;
    cartList.appendChild(li);

    total++;
    cartTotal.textContent = total;
  });
});

