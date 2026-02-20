document.addEventListener("DOMContentLoaded", function () {



  var heroImage = document.querySelector(".hero-image img");

  var images = [
    "./images/hero1.png",
    "./images/hero2.png",
    "./images/hero3.png"
  ];

  var current = 0;

  var leftBtn = document.querySelector(".left");
  var rightBtn = document.querySelector(".right");

  function showImage() {
    heroImage.src = images[current];
  }

  function nextImage() {
    current = current + 1;

    if (current >= images.length) {
      current = 0;
    }

    showImage();
  }

  function prevImage() {
    current = current - 1;

    if (current < 0) {
      current = images.length - 1;
    }

    showImage();
  }

  rightBtn.addEventListener("click", nextImage);
  leftBtn.addEventListener("click", prevImage);




  var countdown = document.querySelector(".countdown");


  var endDate = new Date();
  endDate.setDate(endDate.getDate() + 5);

  function updateTimer() {

    var now = new Date();
    var timeLeft = endDate - now;

    if (timeLeft <= 0) {
      countdown.innerHTML = "00d : 00h : 00m : 00s";
      return;
    }

    var days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    var hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
    var minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
    var seconds = Math.floor((timeLeft / 1000) % 60);

    countdown.innerHTML =
      days + "d : " +
      hours + "h : " +
      minutes + "m : " +
      seconds + "s";
  }

  setInterval(updateTimer, 1000);

});