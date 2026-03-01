var nav = document.querySelector('nav');
var body = document.body;
var btn = document.querySelectorAll('button');
var h3 = document.querySelector('h3');

body.addEventListener('wheel', function (dets) {
  if (dets.deltaY > 0) {
    nav.style.transform = 'translateY(-100%)';
  } else {
    nav.style.transform = 'translateY(0%)';
  }
});


btn.forEach(function(button){
  button.addEventListener('click', function () {
    if (this.textContent.trim() === 'Place Order') {
      this.textContent = 'Order Placed';
      this.style.backgroundColor = 'white';
      this.style.color = 'orangered';
    } else {
      this.textContent = 'Place Order'; 
      this.style.backgroundColor = 'orangered';
      this.style.color = 'white';
    }
  });
});

var cards = document.querySelectorAll('.cards');

cards.forEach(function(card) {
  var plus = card.querySelector('.ri-add-line');
  var minus = card.querySelector('.ri-subtract-line');
  var countEl = card.querySelector('quantity h3');

  let count = 0;

  plus.addEventListener('click', function () {
    count++;
    countEl.textContent = count;
  });

  minus.addEventListener('click', function () {
    if (count > 0) {
      count--;
      countEl.textContent = count;
    }
  });
});