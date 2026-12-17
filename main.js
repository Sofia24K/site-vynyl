// Лічильник
window.addEventListener('click', function (event) {

  if (event.target.dataset.action === 'plus' || event.target.dataset.action === 'minus') {

    const counterWrapper = event.target.closest('.counter-wrapper');
    const counter = counterWrapper.querySelector('[data-counter]');

    // Кнопка "+"
    if (event.target.dataset.action === 'plus') {
      counter.innerText = ++counter.innerText;
    }

    // Кнопка "-"
    if (event.target.dataset.action === 'minus') {
      if (parseInt(counter.innerText) > 1) {
        counter.innerText = --counter.innerText;
      } else if (event.target.closest('.cart-wrapper') && parseInt(counter.innerText) === 1) {
        event.target.closest('.cart-item').remove();
      }
    }
  }
});

//Кошик
const cartWrapper = document.querySelector('.cart-wrapper');

function toggleCartStatus() {
  const cartEmptyBadge = document.querySelector('[data-cart-empty]');
  const cartOrder = document.querySelector('[data-cart-order]');

  if (cartWrapper.children.length > 0) {
    cartEmptyBadge.classList.add('none');
    cartOrder.classList.remove('none');
  } else {
    cartEmptyBadge.classList.remove('none');
    cartOrder.classList.add('none');
  }
}

function calcCartPrice() {
  const priceElements = cartWrapper.querySelectorAll('.cart-item__price');
  const totalPriceEl = document.querySelector('.total-price');

  let priceTotal = 0;

  priceElements.forEach(function (item) {
    const amountEl = item.closest('.cart-item').querySelector('[data-counter]');
    priceTotal += parseInt(item.innerText) * parseInt(amountEl.innerText);
  });

  totalPriceEl.innerText = priceTotal;
}

function recalcCart() {
  toggleCartStatus();
  calcCartPrice();
}

window.addEventListener('click', function (event) {

  if (event.target.dataset.action === 'plus' || event.target.dataset.action === 'minus') {
    recalcCart();
  }

  if (event.target.hasAttribute('data-cart')) {

    const card = event.target.closest('.card');

    const productInfo = {
      id: card.dataset.id,                                               
      imgSrc: card.querySelector('.card__img img').getAttribute('src'),  
      title: card.querySelector('.card__title').innerText,               
      price: card.querySelector('.price').innerText,                   
      counter: card.querySelector('[data-counter]').innerText            
    };

    console.log(productInfo);

    const itemInCart = cartWrapper.querySelector('[data-id="' + productInfo.id + '"]');

    if (itemInCart) {
      const counterInCart = itemInCart.querySelector('[data-counter]');
      counterInCart.innerText = parseInt(counterInCart.innerText) + parseInt(productInfo.counter);
    } else {
      const cartItemHTML = `
        <div class="cart-item" data-id="${productInfo.id}">
          <div class="cart-item__img">
            <img src="${productInfo.imgSrc}" alt="">
          </div>
          <div class="cart-item__title">${productInfo.title}</div>

          <div class="items items--small counter-wrapper">
            <div class="items__control" data-action="minus">-</div>
            <div class="items__current" data-counter>${productInfo.counter}</div>
            <div class="items__control" data-action="plus">+</div>
          </div>

          <div class="cart-item__price">${productInfo.price}</div>
        </div>`;

      cartWrapper.insertAdjacentHTML('beforeend', cartItemHTML);
    }

    card.querySelector('[data-counter]').innerText = '1';

    recalcCart();
  }
});