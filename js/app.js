const swiper = new Swiper(".mySwiper", {
  loop: true, // cheksiz aylanish
  autoplay: {
    delay: 2500, // 2.5 soniyada o‘tadi
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});





const track = document.querySelector('.category-track');
const cards = document.querySelectorAll('.category-card');
const btnPrev = document.querySelector('.arrow.left');
const btnNext = document.querySelector('.arrow.right');

let index = 0;
const visible = 6; // nechta ko‘rinadi
const total = cards.length;

function updateSlider() {
  const cardWidth = cards[0].offsetWidth + 15;
  track.style.transform = `translateX(-${index * cardWidth}px)`;
}

btnNext.addEventListener('click', () => {
  if (index < total - visible) {
    index++;
  } else {
    index = 0;
  }
  updateSlider();
});

btnPrev.addEventListener('click', () => {
  if (index > 0) {
    index--;
  } else {
    index = total - visible;
  }
  updateSlider();
});














let Cards = [
  {
      model: "S25ultra",
      brand: "Samsung",
      storage: "12/1tb",
      prise: "1200$",
      color: "Darkblue",
      img: "./images/SAMSUNG.jpg",
      description: "better than iphone with 200mp camera "
  },
  {
      model: "Iphone 17 pro Max ",
      brand: "Apple",
      storage: "12/1tb",
      prise: "999$",
      color: "Orange",
      img: "./images/iphone.jpg",
      description: "Iphone 17 pro max ultra camera quality "
  },
  {
      model: "Honer x70",
      brand: "Honor",
      storage: "12/256gb",
      prise: "800$",
      color: "blue",
      img: "https://olcha.uz/image/700x700/products/l1GIkg2U12o2DZATjpVGRgSp4EYREGTgCSnLCWgtrLz5KHu7OWom5aXUaaFV.jpg",
      description: "better than iphone with 200mp camera "
  },
  {
      model: "Xiomi12",
      brand: "Xiomi",
      storage: "12/1tb",
      prise: "1000$",
      color: "black",
      img: "https://assets.chakana.uz/product/main_image/desktop/642bd6fd7b03b.png",
      description: "better than iphone with 200mp camera "
  },
  {
      model: "Infinix hot 50",
      brand: "Xiomi",
      storage: "12/8/256gb",
      prise: "300$",
      color: "white",
      img: "https://joybox.uz/wp-content/uploads/2024/12/smartfon-infinix-hot-50-pro-8256gb-dreamy-purple.jpg",
      description: "better than iphone with 200mp camera "
  },
  {
      model: "redmi 14 pro",
      brand: "Redmi",
      storage: "8/256gb",
      prise: "250$",
      color: "cyan",
      img: "https://mi-store.uz/wp-content/uploads/2025/08/0a020cf0e935d8022f088afa7b3be56b-768x768.jpg",
      description: "better than iphone with 200mp camera "
  },
  {
      model: "poco x7 ",
      brand: "Poco",
      storage: "8/256gb",
      prise: "350$",
      color: "gray",
      img: "https://assets.asaxiy.uz/product/items/desktop/bd2cbd611e6e14b92ea85642f8f7cd232025011914193776820BwbCEKVL8u.jpg.webp",
      description: "better than iphone with 200mp camera "
  },
  {
      model: "Huavei p30 lite ",
      brand: "Huavei",
      storage: "8/256gb",
      prise: "350$",
      color: "white",
      img: "https://m.media-amazon.com/images/I/61ux1R91ItL._AC_UF1000,1000_QL80_.jpg",
      description: "better than iphone with 200mp camera "
  },
  {
    model: "S25ultra",
    brand: "Samsung",
    storage: "12/1tb",
    prise: "1200$",
    color: "Darkblue",
    img: "./images/SAMSUNG.jpg",
    description: "better than iphone with 200mp camera "
},
{
    model: "Iphone 17pro max",
    brand: "Apple",
    storage: "12/1tb",
    prise: "2200$",
    color: "Orange",
    img: "./images/iphone.jpg",
    description: "Iphone 17 pro max ultra camera quality "
},
{
    model: "Honer x70",
    brand: "Honor",
    storage: "12/256gb",
    prise: "800$",
    color: "blue",
    img: "https://olcha.uz/image/700x700/products/l1GIkg2U12o2DZATjpVGRgSp4EYREGTgCSnLCWgtrLz5KHu7OWom5aXUaaFV.jpg",
    description: "better than iphone with 200mp camera "
},
{
    model: "Xiomi12",
    brand: "Xiomi",
    storage: "12/1tb",
    prise: "1000$",
    color: "black",
    img: "https://assets.chakana.uz/product/main_image/desktop/642bd6fd7b03b.png",
    description: "better than iphone with 200mp camera "
},
{
    model: "Infinix hot 50",
    brand: "Xiomi",
    storage: "12/8/256gb",
    prise: "300$",
    color: "white",
    img: "https://joybox.uz/wp-content/uploads/2024/12/smartfon-infinix-hot-50-pro-8256gb-dreamy-purple.jpg",
    description: "better than iphone with 200mp camera "
},
{
    model: "redmi 14 pro",
    brand: "Redmi",
    storage: "8/256gb",
    prise: "250$",
    color: "cyan",
    img: "https://mi-store.uz/wp-content/uploads/2025/08/0a020cf0e935d8022f088afa7b3be56b-768x768.jpg",
    description: "better than iphone with 200mp camera "
},
{
    model: "poco x7 ",
    brand: "Poco",
    storage: "8/256gb",
    prise: "350$",
    color: "gray",
    img: "https://assets.asaxiy.uz/product/items/desktop/bd2cbd611e6e14b92ea85642f8f7cd232025011914193776820BwbCEKVL8u.jpg.webp",
    description: "better than iphone with 200mp camera "
},
{
  model: "samsung ",
  brand: "tel",
  storage: "8/256gb",
  prise: "350$",
  color: "gray",
  img: "https://assets.chakana.uz/product/main_image/desktop/642bd6fd7b03b.png",
  description: "better than iphone with 200mp camera "
},
];


let container = document.querySelector(".container");
let searchinput = document.querySelector(".search");

function renderCard(items) {
    container.innerHTML = "";
    items.forEach((item) => {
        let card = document.createElement("div");
        card.classList.add("box");
        card.innerHTML = `
            <img src="${item.img}" alt="${item.model}" class="product-img">
            <h2>${item.model}</h2>
            <h3>${item.brand}</h3>
            <p>${item.storage}</p>
            <mark>${item.prise}</mark>
            <p>${item.color}</p>
            <p>${item.description}</p>
            <button> savatga koshish</button>
        `;
        container.appendChild(card);
    });
}

searchinput.addEventListener("input", function(e) {
    let searchvalue = e.target.value.toLowerCase();
    let filtered = Cards.filter((item) =>
        (item.model || '').toLowerCase().includes(searchvalue) ||
        (item.brand || '').toLowerCase().includes(searchvalue) ||
        (item.storage || '').toLowerCase().includes(searchvalue) ||
        (item.color || '').toLowerCase().includes(searchvalue) ||
        (item.prise || '').toLowerCase().includes(searchvalue)
    );
    renderCard(filtered);
});

renderCard(Cards);




const CartModal = {
  modal: document.getElementById("cart-modal"),
  cartBtn: document.getElementById("cart-btn"),
  closeBtn: document.querySelector(".close"),

  init() {
    this.cartBtn.addEventListener("click", () => this.show());
    this.closeBtn.addEventListener("click", () => this.hide());
    window.addEventListener("click", e => {
      if (e.target === this.modal) this.hide();
    });
  },

  show() {
    this.modal.style.display = "block";
  },

  hide() {
    this.modal.style.display = "none";
  }
};

// 🚀 Ishga tushirish
CartModal.init();


















