const estimates = {
  terrace: {
    sizes: [[2, 3], [3, 4], [3, 5], [4, 6]],
    rate: 8500,
    detail: 'Базовая открытая деревянная терраса. Навес, остекление и ограждение рассчитываются отдельно.'
  },
  veranda: {
    sizes: [[2, 3], [3, 4], [3, 5], [4, 6]],
    rate: 18000,
    detail: 'В ориентировочную стоимость входят кровля, утепление толщиной 150 мм и обшивка веранды. Расчёт по площади пола — от 18 000 ₽/м². Остекление, двери и дополнительные работы уточняются отдельно.'
  },
  gazebo: {
    sizes: [[3, 3], [3, 4], [4, 4], [4, 6]],
    rate: 15385,
    detail: 'Базовая деревянная беседка. Комплектация и дополнительные опции могут изменить цену.'
  },
  utility: {
    sizes: [[2, 3, 182000], [3, 4, 248000]],
    rate: 248000 / 12,
    detail: 'Деревянный хозблок. Оснащение и отделка согласовываются отдельно.'
  }
};
const dialog = document.querySelector('#service-estimate');
const sizeSelect = document.querySelector('#estimate-size');
const customSize = document.querySelector('#estimate-custom');
const widthInput = document.querySelector('#estimate-width');
const lengthInput = document.querySelector('#estimate-length');
const total = document.querySelector('#estimate-total');
const money = new Intl.NumberFormat('ru-RU');
let estimate;

function readDimension(input) {
  const value = input.value.trim().replace(',', '.');
  return /^\d+(?:\.\d+)?$/.test(value) ? Number(value) : NaN;
}

function updateTotal() {
  const custom = sizeSelect.value === 'custom';
  customSize.hidden = !custom;

  const [width, length, presetPrice] = custom
    ? [readDimension(widthInput), readDimension(lengthInput)]
    : estimate.sizes[sizeSelect.selectedIndex];
  const area = width * length;
  const amount = Math.ceil(area * estimate.rate / 1000) * 1000;

  if (!(width > 0 && length > 0 && area > 0 && Number.isFinite(amount))) {
    total.textContent = 'Введите длину и ширину в метрах.';
    return;
  }

  const matchingSize = custom && estimate.sizes.find(([w, l]) =>
    (w === width && l === length) || (w === length && l === width)
  );
  const price = presetPrice ?? matchingSize?.[2] ?? amount;
  total.textContent = 'Ориентир от ' + money.format(price) + ' ₽';
}

for (const button of document.querySelectorAll('[data-estimate]')) {
  const card = button.closest('article');
  card.addEventListener('click', () => {
    button.focus({ preventScroll: true });
    estimate = estimates[button.dataset.estimate];
    document.querySelector('#estimate-title').textContent = button.textContent.trim();
    document.querySelector('#estimate-details').textContent = estimate.detail;
    sizeSelect.replaceChildren(...estimate.sizes.map(([width, length]) =>
      new Option(width + ' × ' + length + ' м · ' + width * length + ' м²')
    ), new Option('Свой размер', 'custom'));
    updateTotal();
    dialog.showModal();
  });
}

sizeSelect.addEventListener('change', () => {
  updateTotal();
  if (!customSize.hidden) widthInput.focus();
});
widthInput.addEventListener('input', updateTotal);
lengthInput.addEventListener('input', updateTotal);
document.querySelector('#estimate-contact').addEventListener('click', () => dialog.close());
