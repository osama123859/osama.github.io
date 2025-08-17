  
// welcome animation
document.addEventListener("DOMContentLoaded", function() {
    var options = {
    strings: [" I'm a Web Developer.", " I'm a Web Designer."],
    loop: true,
    typeSpeed: 100,
    backSpeed: 100,
    startDelay: 1000,
    backDelay: 2000
  };
  var typed = new Typed(".multiText", options);
  typed.onStringTyped = function(arrayPos) {
    // Reset Typed instance to start typing from the beginning
    typed.reset();
  };
  });
  
  
  // scroll down icon
  function scrollToContent() {
    // Calculate the position to scroll to
    var targetPosition = window.innerHeight; // You can adjust this value as needed
    // Scroll smoothly to the target position
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }
  
  // section on click
  $(document).ready(function() {
    $("a").on('click', function(event) {
      if (this.hash !== "") {
        event.preventDefault();
        var hash = this.hash;
        $('html, body').animate({
          scrollTop: $(hash).offset().top
        }, 200, function(){
          window.location.hash = hash;
        });
      }
    });
  });




// images
function openCity(cityName) {
  var i;
  var x = document.getElementsByClassName("city");
  for (i = 0; i < x.length; i++) {
    x[i].style.display = "none";  
  }
  document.getElementById(cityName).style.display = "block";  
}




// img 1 js

var modal = document.getElementById("myModal");

// Get the image and insert it inside the modal - use its "alt" text as a caption
var img = document.getElementById("overlay");
var nav = document.getElementById("header");
// var modalImg = document.getElementById("my_Img");
// var captionText = document.getElementById("caption");

img.onclick = function(){
  nav.style.display="none";
  modal.style.display = "block";
  
  // modalImg.src = this.src;
  // captionText.innerHTML = this.alt;
}

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close")[0];

// When the user clicks on <span> (x), close the modal
span.onclick = function() {
  modal.style.display = "none";
  nav.style.display="block";
  
}

// img 2 js
var modal1 = document.getElementById("myModal1");

// Get the image and insert it inside the modal - use its "alt" text as a caption
var img1 = document.getElementById("overlay1");
// var modalImg = document.getElementById("img1");
// var captionText = document.getElementById("caption1");

img1.onclick = function(){
  nav.style.display="none";
  modal1.style.display = "block";
  
  // modalImg.src = this.src;
  // captionText.innerHTML = this.alt;
}

// Get the <span> element that closes the modal
var span1 = document.getElementsByClassName("close")[1];

// When the user clicks on <span> (x), close the modal
span1.onclick = function() {
  modal1.style.display = "none";
  nav.style.display="block";
  
}


// // img 3 js
var modal2 = document.getElementById("myModal2");

// Get the image and insert it inside the modal - use its "alt" text as a caption
var img2 = document.getElementById("overlay2");
var nav = document.getElementById("header");
// var modalImg = document.getElementById("img2");
// var captionText = document.getElementById("caption2");

img2.onclick = function(){
  nav.style.display="none";
  modal2.style.display = "block";
  
  // modalImg.src = this.src;
  // captionText.innerHTML = this.alt;
}

// Get the <span> element that closes the modal
var span2 = document.getElementsByClassName("close")[2];

// When the user clicks on <span> (x), close the modal
span2.onclick = function() {
  modal2.style.display = "none";
  nav.style.display="block";
  
}

// // img 4 js
var modal3 = document.getElementById("myModal3");

// Get the image and insert it inside the modal - use its "alt" text as a caption
var img3 = document.getElementById("overlay3");
var nav = document.getElementById("header");
// var modalImg = document.getElementById("img3");
// var captionText = document.getElementById("caption3");

img3.onclick = function(){
  nav.style.display="none";
  modal3.style.display = "block";
  
  // modalImg.src = this.src;
  // captionText.innerHTML = this.alt;
}

// Get the <span> element that closes the modal
var span3 = document.getElementsByClassName("close")[3];

// When the user clicks on <span> (x), close the modal
span3.onclick = function() {
  modal3.style.display = "none";
  nav.style.display="block";
}

// // img 5 js
var modal4 = document.getElementById("myModal4");

// Get the image and insert it inside the modal - use its "alt" text as a caption
var img4 = document.getElementById("overlay4");
var nav = document.getElementById("header");
// var modalImg = document.getElementById("img3");
// var captionText = document.getElementById("caption3");

img4.onclick = function(){
  nav.style.display="none";
  modal4.style.display = "block";
  
  // modalImg.src = this.src;
  // captionText.innerHTML = this.alt;
}

// Get the <span> element that closes the modal
var span4 = document.getElementsByClassName("close")[4];

// When the user clicks on <span> (x), close the modal
span4.onclick = function() {
  modal4.style.display = "none";
  nav.style.display="block";
}

// // img 6 js
var modal5 = document.getElementById("myModal5");

// Get the image and insert it inside the modal - use its "alt" text as a caption
var img5 = document.getElementById("overlay5");
var nav = document.getElementById("header");
// var modalImg = document.getElementById("img3");
// var captionText = document.getElementById("caption3");

img5.onclick = function(){
  nav.style.display="none";
  modal5.style.display = "block";
  
  // modalImg.src = this.src;
  // captionText.innerHTML = this.alt;
}

// Get the <span> element that closes the modal
var span5 = document.getElementsByClassName("close")[5];

// When the user clicks on <span> (x), close the modal
span5.onclick = function() {
  modal5.style.display = "none";
  nav.style.display="block";
}

// // img 7 js
var modal6 = document.getElementById("myModal6");

// Get the image and insert it inside the modal - use its "alt" text as a caption
var img6 = document.getElementById("overlay6");
var nav = document.getElementById("header");
// var modalImg = document.getElementById("img3");
// var captionText = document.getElementById("caption3");

img6.onclick = function(){
  nav.style.display="none";
  modal6.style.display = "block";
  
  // modalImg.src = this.src;
  // captionText.innerHTML = this.alt;
}

// Get the <span> element that closes the modal
var span6 = document.getElementsByClassName("close")[6];

// When the user clicks on <span> (x), close the modal
span6.onclick = function() {
  modal6.style.display = "none";
  nav.style.display="block";
}

// // img 8 js
var modal8 = document.getElementById("myModal-2");

// Get the image and insert it inside the modal - use its "alt" text as a caption
var img8 = document.getElementById("overlay-2");
var nav = document.getElementById("header");
// var modalImg = document.getElementById("img2");
// var captionText = document.getElementById("caption2");

img8.onclick = function(){
  nav.style.display="none";
  modal8.style.display = "block";
  
  // modalImg.src = this.src;
  // captionText.innerHTML = this.alt;
}

// Get the <span> element that closes the modal
var span8 = document.getElementsByClassName("close")[7];

// When the user clicks on <span> (x), close the modal
span8.onclick = function() {
  modal8.style.display = "none";
  nav.style.display="block";
  
}


// // img 9 js
var modal9 = document.getElementById("myModal-5");

// Get the image and insert it inside the modal - use its "alt" text as a caption
var img9 = document.getElementById("overlay-5");
var nav = document.getElementById("header");
// var modalImg = document.getElementById("img3");
// var captionText = document.getElementById("caption3");

img9.onclick = function(){
  nav.style.display="none";
  modal9.style.display = "block";
  
  // modalImg.src = this.src;
  // captionText.innerHTML = this.alt;
}

// Get the <span> element that closes the modal
var span9 = document.getElementsByClassName("close")[8];

// When the user clicks on <span> (x), close the modal
span9.onclick = function() {
  modal9.style.display = "none";
  nav.style.display="block";
}

// // img 10 js
var modal10 = document.getElementById("myModal-3");

// Get the image and insert it inside the modal - use its "alt" text as a caption
var img10 = document.getElementById("overlay-3");
var nav = document.getElementById("header");
// var modalImg = document.getElementById("img3");
// var captionText = document.getElementById("caption3");

img10.onclick = function(){
  nav.style.display="none";
  modal10.style.display = "block";
  
  // modalImg.src = this.src;
  // captionText.innerHTML = this.alt;
}

// Get the <span> element that closes the modal
var span10 = document.getElementsByClassName("close")[9];

// When the user clicks on <span> (x), close the modal
span10.onclick = function() {
  modal10.style.display = "none";
  nav.style.display="block";
}

// img11
var modal11 = document.getElementById("myModal-");

// Get the image and insert it inside the modal - use its "alt" text as a caption
var img11 = document.getElementById("overlay-");
var nav = document.getElementById("header");
// var modalImg = document.getElementById("my_Img");
// var captionText = document.getElementById("caption");

img11.onclick = function(){
  nav.style.display="none";
  modal11.style.display = "block";
  
  // modalImg.src = this.src;
  // captionText.innerHTML = this.alt;
}

// Get the <span> element that closes the modal
var span11 = document.getElementsByClassName("close")[10];

// When the user clicks on <span> (x), close the modal
span11.onclick = function() {
  modal11.style.display = "none";
  nav.style.display="block";
  
}

// img12

var modal12 = document.getElementById("myModal-1");

// Get the image and insert it inside the modal - use its "alt" text as a caption
var img12 = document.getElementById("overlay-1");
// var modalImg = document.getElementById("img1");
// var captionText = document.getElementById("caption1");

img12.onclick = function(){
  nav.style.display="none";
  modal12.style.display = "block";
  
  // modalImg.src = this.src;
  // captionText.innerHTML = this.alt;
}

// Get the <span> element that closes the modal
var span12 = document.getElementsByClassName("close")[11];

// When the user clicks on <span> (x), close the modal
span12.onclick = function() {
  modal12.style.display = "none";
  nav.style.display="block";
  
}

// img 12

var modal13 = document.getElementById("myModal-6");

// Get the image and insert it inside the modal - use its "alt" text as a caption
var img13 = document.getElementById("overlay-6");
var nav = document.getElementById("header");
// var modalImg = document.getElementById("img3");
// var captionText = document.getElementById("caption3");

img13.onclick = function(){
  nav.style.display="none";
  modal13.style.display = "block";
  
  // modalImg.src = this.src;
  // captionText.innerHTML = this.alt;
}

// Get the <span> element that closes the modal
var span13 = document.getElementsByClassName("close")[12];

// When the user clicks on <span> (x), close the modal
span13.onclick = function() {
  modal13.style.display = "none";
  nav.style.display="block";
}

// img14
var modal14 = document.getElementById("myModal-4");

// Get the image and insert it inside the modal - use its "alt" text as a caption
var img14 = document.getElementById("overlay-4");
var nav = document.getElementById("header");
// var modalImg = document.getElementById("img3");
// var captionText = document.getElementById("caption3");

img14.onclick = function(){
  nav.style.display="none";
  modal14.style.display = "block";
  
  // modalImg.src = this.src;
  // captionText.innerHTML = this.alt;
}

// Get the <span> element that closes the modal
var span14 = document.getElementsByClassName("close")[13];

// When the user clicks on <span> (x), close the modal
span14.onclick = function() {
  modal14.style.display = "none";
  nav.style.display="block";
}

// img15
var modal15 = document.getElementById("myModal--1");

// Get the image and insert it inside the modal - use its "alt" text as a caption
var img15 = document.getElementById("overlay--1");
// var modalImg = document.getElementById("img1");
// var captionText = document.getElementById("caption1");

img15.onclick = function(){
  nav.style.display="none";
  modal15.style.display = "block";
  
  // modalImg.src = this.src;
  // captionText.innerHTML = this.alt;
}

// Get the <span> element that closes the modal
var span15 = document.getElementsByClassName("close")[14];

// When the user clicks on <span> (x), close the modal
span15.onclick = function() {
  modal15.style.display = "none";
  nav.style.display="block";
  
}
