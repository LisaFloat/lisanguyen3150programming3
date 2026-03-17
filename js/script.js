const catBox = document.getElementById("catBox");
const dogBox = document.getElementById("dogBox");
const cowBox = document.getElementById("cowBox");

const showCatBtn = document.getElementById("showCatBtn");
const showDogBtn = document.getElementById("showDogBtn");
const showCowBtn = document.getElementById("showCowBtn");

const hideCatBtn = document.getElementById("hideCatBtn");
const hideDogBtn = document.getElementById("hideDogBtn");
const hideCowBtn = document.getElementById("hideCowBtn");

const resetZooBtn = document.getElementById("resetZooBtn");
const counterText = document.getElementById("counterText");

let animalsOnScreen = 0;
let catVisible = false;
let dogVisible = false;
let cowVisible = false;

function updateCounter() {
  counterText.textContent = `Animals on screen: ${animalsOnScreen}`;
}

function showAnimal(box, revealBtn, animalName) {
  if (animalName === "cat" && !catVisible) {
    box.style.display = "flex";
    revealBtn.classList.add("active");
    catVisible = true;
    animalsOnScreen++;
  }

  if (animalName === "dog" && !dogVisible) {
    box.style.display = "flex";
    revealBtn.classList.add("active");
    dogVisible = true;
    animalsOnScreen++;
  }

  if (animalName === "cow" && !cowVisible) {
    box.style.display = "flex";
    revealBtn.classList.add("active");
    cowVisible = true;
    animalsOnScreen++;
  }

  updateCounter();
}

function hideAnimal(box, revealBtn, animalName) {
  if (animalName === "cat" && catVisible) {
    box.style.display = "none";
    revealBtn.classList.remove("active");
    catVisible = false;
    animalsOnScreen--;
  }

  if (animalName === "dog" && dogVisible) {
    box.style.display = "none";
    revealBtn.classList.remove("active");
    dogVisible = false;
    animalsOnScreen--;
  }

  if (animalName === "cow" && cowVisible) {
    box.style.display = "none";
    revealBtn.classList.remove("active");
    cowVisible = false;
    animalsOnScreen--;
  }

  updateCounter();
}

function resetZoo() {
  catBox.style.display = "none";
  dogBox.style.display = "none";
  cowBox.style.display = "none";

  showCatBtn.classList.remove("active");
  showDogBtn.classList.remove("active");
  showCowBtn.classList.remove("active");

  catVisible = false;
  dogVisible = false;
  cowVisible = false;
  animalsOnScreen = 0;

  updateCounter();
}

showCatBtn.addEventListener("click", function () {
  showAnimal(catBox, showCatBtn, "cat");
});

showDogBtn.addEventListener("click", function () {
  showAnimal(dogBox, showDogBtn, "dog");
});

showCowBtn.addEventListener("click", function () {
  showAnimal(cowBox, showCowBtn, "cow");
});

hideCatBtn.addEventListener("click", function () {
  hideAnimal(catBox, showCatBtn, "cat");
});

hideDogBtn.addEventListener("click", function () {
  hideAnimal(dogBox, showDogBtn, "dog");
});

hideCowBtn.addEventListener("click", function () {
  hideAnimal(cowBox, showCowBtn, "cow");
});

resetZooBtn.addEventListener("click", function () {
  resetZoo();
});

updateCounter();