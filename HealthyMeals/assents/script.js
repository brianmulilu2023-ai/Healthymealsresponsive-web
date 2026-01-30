let cart = JSON.parse(localStorage.getItem("cart")) || [];

// AUTH
function signup() {
  let u = newUser.value;
  let p = newPass.value;
  localStorage.setItem("user", u);
  localStorage.setItem("pass", p);
  alert("Account created!");
  window.location.href = "index.html";
}

function loginUser() {
  let username = document.getElementById("username").value.trim();
  let contact = document.getElementById("contact").value.trim();
  let password = document.getElementById("password").value.trim();
  let msg = document.getElementById("loginMsg");

  if (username === "" || contact === "" || password === "") {
      msg.innerText = "Please fill all fields";
      return;
  }

  if (password.length < 4) {
      msg.innerText = "Password too short";
      return;
  }

  // Save user session
  localStorage.setItem("loggedInUser", username);

  // Go to landing page
  window.location.href = "home.html";
}


// NAV
function goMenu(){ window.location.href="menu.html"; }
function goHome(){ window.location.href="home.html"; }

// CART
function addToCart(name,price){
  cart.push({name,price});
  localStorage.setItem("cart",JSON.stringify(cart));
  showCart();
}

function showCart(){
  let div=document.getElementById("cartItems");
  if(!div) return;
  let total=0;
  div.innerHTML="";
  cart.forEach(i=>{
    div.innerHTML+=`${i.name} - Ksh ${i.price}<br>`;
    total+=i.price;
  });
  total && (document.getElementById("total").innerText="Total: Ksh "+total);
}

function checkout(){
  localStorage.setItem("receipt",JSON.stringify(cart));
  localStorage.removeItem("cart");
  window.location.href="receipt.html";
}

// RECEIPT
window.onload=function(){
  showCart();
  let rDiv=document.getElementById("receiptItems");
  if(rDiv){
    let receipt=JSON.parse(localStorage.getItem("receipt"))||[];
    let total=0;
    receipt.forEach(i=>{
      rDiv.innerHTML+=`${i.name} - Ksh ${i.price}<br>`;
      total+=i.price;
    });
    receiptTotal.innerText="Total Paid: Ksh "+total;
  }
}

function logout() {
  alert("Signed out");
  window.location.href = "index.html";
}

let quantities = {
  smoothie: 1,
  salad: 1,
  chicken: 1,
  juice: 1
};


function changeQty(item, change) {
  quantities[item] += change;
  if (quantities[item] < 1) quantities[item] = 1;
  document.getElementById(item + "Qty").innerText = quantities[item];
}

function addToCartWithQty(name, price, key) {
  let qty = quantities[key];
  for (let i = 0; i < qty; i++) {
    addToCart(name, price);
  }
}




