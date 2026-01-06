const refs = {
  input: document.querySelector('#controls input[type="number"]'),
  createBtn: document.querySelector('button[data-create]'),
  destroyBtn: document.querySelector('button[data-destroy]'),
  boxes: document.querySelector("#boxes"),
};

refs.createBtn.addEventListener("click", onCreate);
refs.destroyBtn.addEventListener("click", destroyBoxes);

function onCreate() {
  const amount = Number(refs.input.value);

 
  if (amount < 1 || amount > 100) return;

  
  destroyBoxes();


  createBoxes(amount);

 
  refs.input.value = "";
}

function createBoxes(amount) {
  const elements = [];
  let size = 30;

  for (let i = 0; i < amount; i++) {
    const box = document.createElement("div");
    box.style.width = `${size}px`;
    box.style.height = `${size}px`;
    box.style.backgroundColor = getRandomHexColor();

    elements.push(box);
    size += 10;
  }

  
  refs.boxes.append(...elements);
}

function destroyBoxes() {
  refs.boxes.innerHTML = "";
}

function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}
