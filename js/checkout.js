document.addEventListener("DOMContentLoaded", function(){


let cart =
JSON.parse(localStorage.getItem("cart")) || [];


let total = 0;


cart.forEach(item => {

  total += item.price;

});


const totalElement =
document.getElementById("checkout-total");


if(totalElement){

  totalElement.textContent = total;

}




document.getElementById("checkout-form")
.addEventListener("submit", function(e){


e.preventDefault();



const name =
document.getElementById("name").value;


const phone =
document.getElementById("phone").value;


const address =
document.getElementById("address").value;



let message =
`*Vrindavan Coffee House Order*%0A%0A`;



message +=
`Name: ${name}%0A`;

message +=
`Phone: ${phone}%0A`;

message +=
`Address: ${address}%0A%0A`;



message +=
`Order Details:%0A`;



cart.forEach(item => {


message +=
`${item.product}%0A`;


if(item.blend){

message +=
`Blend: ${item.blend}%0A`;

}


if(item.roast){

message +=
`Roast: ${item.roast}%0A`;

}


message +=
`Quantity: ${item.quantity}%0A`;

message +=
`Price: ₹${item.price}%0A%0A`;


});



message +=
`Total: ₹${total}`;



const whatsappNumber =
"918247067453";



window.open(
"https://wa.me/" + whatsappNumber + "?text=" + message,
"_blank"
);



localStorage.removeItem("cart");


});


});