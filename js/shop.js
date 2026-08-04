const coffeePricePerKg = 900;
const chicoryPricePerKg = 300;

const arabicaPricePerKg = 1800;
const robustaPricePerKg = 1000;


// FILTER COFFEE CALCULATOR

function calculatePowderPrice() {

  const coffeePercent =
    Number(document.getElementById("coffee-percent").value);

  const quantity =
    Number(document.getElementById("powder-quantity").value);


  const chicoryPercent = 100 - coffeePercent;


  const pricePerKg =
    ((coffeePercent / 100) * coffeePricePerKg) +
    ((chicoryPercent / 100) * chicoryPricePerKg);


  const finalPrice =
    Math.round(pricePerKg * quantity);


  document.getElementById("powder-price").textContent =
    finalPrice;

}



document.getElementById("coffee-percent")
.addEventListener("change", calculatePowderPrice);


document.getElementById("powder-quantity")
.addEventListener("change", calculatePowderPrice);



calculatePowderPrice();



// SHOW CUSTOM BEAN MIX

const beanType =
document.getElementById("bean-type");


beanType.addEventListener("change", function(){

  if(this.value === "custom"){

    document.getElementById("custom-mix")
    .style.display = "block";

  }

  else {

    document.getElementById("custom-mix")
    .style.display = "none";

  }


  calculateBeanPrice();

});function calculateBeanPrice() {

  const type =
  document.getElementById("bean-type").value;


  const quantity =
  Number(document.getElementById("bean-quantity").value);


  let pricePerKg = 0;



  if(type === "arabica") {

    pricePerKg = arabicaPricePerKg;

  }


  else if(type === "robusta") {

    pricePerKg = robustaPricePerKg;

  }


  else if(type === "custom") {


    const arabicaPercent =
    Number(document.getElementById("arabica-percent").value);


    const robustaPercent =
    100 - arabicaPercent;


    pricePerKg =
    ((arabicaPercent / 100) * arabicaPricePerKg) +
    ((robustaPercent / 100) * robustaPricePerKg);

  }



  const finalPrice =
  Math.round(pricePerKg * quantity);



  document.getElementById("bean-price").textContent =
  finalPrice;

}



document.getElementById("bean-type")
.addEventListener("change", calculateBeanPrice);


document.getElementById("bean-quantity")
.addEventListener("change", calculateBeanPrice);


document.getElementById("arabica-percent")
.addEventListener("change", calculateBeanPrice);



calculateBeanPrice();





// ADD FILTER COFFEE TO CART

function addPowderToCart(){


  let cart =
  JSON.parse(localStorage.getItem("cart")) || [];



  const coffee =
  document.getElementById("coffee-percent").value;


  const quantity =
  document.getElementById("powder-quantity").value;



  const price =
  document.getElementById("powder-price").textContent;



  cart.push({

    product:"Filter Coffee Powder",
    blend: coffee + "% Coffee + " + (100-coffee) + "% Chicory",
    quantity: quantity + " Kg",
    price: Number(price)

  });



  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );


  alert("Filter Coffee added to cart");


}// ADD COFFEE BEANS TO CART

function addBeansToCart(){


  let cart =
  JSON.parse(localStorage.getItem("cart")) || [];



  const type =
  document.getElementById("bean-type").value;



  const roast =
  document.getElementById("roast").value;



  const quantity =
  document.getElementById("bean-quantity").value;



  const price =
  document.getElementById("bean-price").textContent;



  let beanName = "";


  if(type === "arabica") {

    beanName = "Arabica Beans";

  }


  else if(type === "robusta") {

    beanName = "Robusta Beans";

  }


  else {

    const arabica =
    document.getElementById("arabica-percent").value;

    beanName =
    "Custom Mix (" + arabica + "% Arabica + " +
    (100-arabica) + "% Robusta)";

  }



  cart.push({

    product: "Roasted Coffee Beans",

    blend: beanName,

    roast: roast,

    quantity: quantity + " Kg",

    price: Number(price)

  });



  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );



  alert("Coffee Beans added to cart");


}



// UPDATE CART COUNT

document.addEventListener("DOMContentLoaded", function(){


  let cart =
  JSON.parse(localStorage.getItem("cart")) || [];


  const count =
  document.getElementById("cart-count");


  if(count){

    count.textContent = cart.length;

  }


});