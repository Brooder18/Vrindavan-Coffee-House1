document.addEventListener("DOMContentLoaded", function(){


let cart =
JSON.parse(localStorage.getItem("cart")) || [];


const cartItems =
document.getElementById("cart-items");


const cartTotal =
document.getElementById("cart-total");


const cartCount =
document.getElementById("cart-count");



function displayCart(){


cartItems.innerHTML = "";


let total = 0;



if(cart.length === 0){

cartItems.innerHTML =
"<p>Your cart is empty.</p>";

cartTotal.textContent = 0;

return;

}



cart.forEach((item,index)=>{


total += item.price;



let div =
document.createElement("div");


div.className = "cart-product";


div.innerHTML = `

<h3>${item.product}</h3>

<p>${item.blend || ""}</p>

<p>${item.roast || ""}</p>

<p>${item.quantity}</p>

<h4>₹${item.price}</h4>


<button onclick="removeItem(${index})">
Remove
</button>

`;



cartItems.appendChild(div);


});



cartTotal.textContent = total;



if(cartCount){

cartCount.textContent = cart.length;

}


}



window.removeItem = function(index){


cart.splice(index,1);


localStorage.setItem(
"cart",
JSON.stringify(cart)
);


displayCart();


}



displayCart();


});