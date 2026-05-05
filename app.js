//  AUTO SLIDER 
let slides = document.querySelectorAll(".slide");
let index = 0;

// Show one image
function showSlide(i) {
  slides.forEach(slide => slide.style.display = "none");
  slides[i].style.display = "block";
}

// Auto change
function autoSlide() {
  index++;
  if (index >= slides.length) {
    index = 0;
  }
  showSlide(index);
}

// Run every 3 seconds
setInterval(autoSlide, 3000);

// Show first image
showSlide(index);
//  MESSAGE 
function showMessage(text) {
  let msg = document.getElementById("msg");
  msg.innerText = text;
  msg.style.display = "block";

  setTimeout(() => {
    msg.style.display = "none";
  }, 2000);
}


// ADD TO CART 
function addToCart(name, price, qtyId) {
  let qty = document.getElementById(qtyId).value;
  alert(name + " added! Qty: " + qty + " ✅");
}