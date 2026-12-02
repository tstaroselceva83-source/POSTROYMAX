const estimates = {
  terrace: {
    sizes: [[2, 3], [3, 4], [3, 5], [4, 6]],
    rate: 8500,
    detail: 'Базовая открытая деревянная терраса. Навес, остекление и ограждение рассчитываются отдельно.'
  },
  gazebo: {
    sizes: [[3, 3], [3, 4], [4, 4], [4, 6]],
    rate: 15385,
    detail: 'Базовая деревянная беседка. Комплектация и дополнительные опции могут изменить цену.'
  },
  utility: {
    sizes: [[2, 3, 182000], [3, 4, 248000]],
    detail: 'Деревянный хозблок. Оснащение и отделка согласовываются отдельно.'
  }
};
const dialog = document.querySelector('#service-estimate');
const sizeSelect = document.querySelector('#estimate-size');
const total = document.querySelector('#estimate-total');
const money = new Intl.NumberFormat('ru-RU');
let estimate;

function updateTotal() {
  const [width, length, price] = estimate.sizes[sizeSelect.selectedIndex];
  const amount = price ?? Math.ceil(width * length * estimate.rate / 1000) * 1000;
  total.textContent = 'Ориентир от ' + money.format(amount) + ' ₽';
}

for (const button of document.querySelectorAll('[data-estimate]')) {
  button.addEventListener('click', () => {
    estimate = estimates[button.dataset.estimate];
    document.querySelector('#estimate-title').textContent = button.textContent;
    document.querySelector('#estimate-details').textContent = estimate.detail;
    sizeSelect.replaceChildren(...estimate.sizes.map(([width, length]) =>
      new Option(width + ' × ' + length + ' м · ' + width * length + ' м²')
    ));
    updateTotal();
    dialog.showModal();
  });
}

sizeSelect.addEventListener('change', updateTotal);
document.querySelector('#estimate-contact').addEventListener('click', () => dialog.close());
