// Selecting elements from the DOM
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i"); // Icon inside the menu button
const leaf1 = document.querySelector('.leaf1');
const leaf2 = document.querySelector('.leaf2');
const bush2 = document.querySelector('.bush2');
const niko = document.querySelector('.niko');
const mount1 = document.querySelector('.mount1');
const mount2 = document.querySelector('.mount2');
const fullImgBox = document.getElementById("fullImgBox"); // Container for full-size image display
const fullImg = document.getElementById("fullImg"); // Full-size image element
const goTopBtn = document.querySelector("[data-go-top]"); // "Go to top" button

// Adding parallax effect on scroll
document.addEventListener('scroll', function() {
  let value = window.scrollY;
  
  // Elements move at different speeds when scrolling to create depth
  leaf1.style.marginLeft = -value + 'px';
  leaf2.style.marginLeft = value + 'px';
  bush2.style.marginBottom = -value + 'px';
  niko.style.marginBottom = -value * 1.5 + 'px';
  mount1.style.marginBottom = -value * 1.1 + 'px';
  mount2.style.marginBottom = -value * 1.2 + 'px';
});

// Show or hide the "Go to top" button based on scroll position
window.addEventListener("scroll", function () {
  if (window.scrollY >= 10) {
    goTopBtn.classList.add("active"); // Show button when scrolled down
  } else {
    goTopBtn.classList.remove("active"); // Hide button when near the top
  }
});

// Toggle mobile navigation menu on and off
menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open"); // Show/hide nav links

  // Update the icon depending on whether the menu is open
  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

// Close the menu when a link is clicked
navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open"); // Hide nav links
  menuBtnIcon.setAttribute("class", "ri-menu-line"); // Reset icon to menu
});

//Makes the banner in about page
const banner = document.querySelector(".banner__container");

if (banner) {
  banner.innerHTML += banner.innerHTML; // Duplicate the banner content
}


// Open a full-size image 
function openFullImg(pic){
  fullImgBox.style.display = "flex"; // Show the lightbox
  fullImg.src = pic; // Set the image source to the clicked picture
}

// Close the full-size image 
function closeFullImg(){
  fullImgBox.style.display = "none"; 
}








