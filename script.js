let imageList = [
  {url: './img/image.png', label: 'Deep Blue'},
  {url: './img/image2.png', label: 'Bright Orange'},
  {url: './img/image3.png', label: 'White Titanium'}
];

let productImg = document.getElementById('product-img');
let colorLabel = document.getElementById('color-label');
let dots = Array.from(document.querySelectorAll('.dot'));
let navBtn = document.querySelector('.nav-btn');
let swatches = [
  document.getElementById('sw-b'),
  document.getElementById('sw-o'),
  document.getElementById('sw-w')
];
let cards = Array.from(document.querySelectorAll('.card-option'));

let currentIndex = 0;

let updateSelection = (index) => {
  if (!imageList[index] || !productImg || !colorLabel) return;

  currentIndex = index;
  productImg.src = imageList[index].url;
  colorLabel.textContent = imageList[index].label;

  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle('active', dotIndex === index);
  });

  swatches.forEach((swatch, swatchIndex) => {
    if (!swatch) return;
    swatch.classList.toggle('active-sw', swatchIndex === index);
  });
};

let selectModel = (selectedCard) => {
  cards.forEach((card) => {
    card.classList.toggle('selected', card === selectedCard);
  });
};

navBtn?.addEventListener('click', () => {
  updateSelection((currentIndex + 1) % imageList.length);
});

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => updateSelection(index));
});

swatches.forEach((swatch, index) => {
  swatch?.addEventListener('click', () => updateSelection(index));
});

cards.forEach((card) => {
  card.addEventListener('click', () => selectModel(card));
});

window.addEventListener('load', () => {
  updateSelection(currentIndex);
});
