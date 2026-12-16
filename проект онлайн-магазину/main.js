// Відстежуємо будь-який клік на сторінці (подія click на window)
window.addEventListener('click', function (event) {

  // Перевіряємо, чи клікнули саме по кнопці "+" або "-"
  if (event.target.dataset.action === 'plus' || event.target.dataset.action === 'minus') {

    // Знаходимо батьківський блок лічильника тієї картки, де був клік
    const counterWrapper = event.target.closest('.counter-wrapper');

    // У цьому блоці знаходимо потрібний лічильник (значення)
    const counter = counterWrapper.querySelector('[data-counter]');

    // Кнопка "+": збільшуємо значення лічильника
    if (event.target.dataset.action === 'plus') {
      counter.innerText = ++counter.innerText;
    }

    // Кнопка "-": зменшуємо значення, але не менше 1
    if (event.target.dataset.action === 'minus') {
      if (parseInt(counter.innerText) > 1) {
        counter.innerText = --counter.innerText;
      }
    }
  }
});