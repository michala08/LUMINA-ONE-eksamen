const mainImage = document.querySelector("#product-main");
const backImage = document.querySelector("#product-back");
const lifestyleImage = document.querySelector("#product-lifestyle");
const colorName = document.querySelector("#color-name");

const buttons = document.querySelectorAll(".color-pickerbox .color");

function changeColor(color, name, button) {

    mainImage.src = `Images/produktimages2/${color}-front.png`;

    backImage.src = `Images/produktimages2/${color}-back.png`;

    lifestyleImage.src = `Images/produktimages2/${color}-lifestyle.png`;

    colorName.textContent = name;

    buttons.forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");
}

document.querySelector(".lilac").addEventListener("click", function() {
    changeColor("lavender", "Lavender Mist", this);
});

document.querySelector(".pink").addEventListener("click", function() {
    changeColor("pink", "Dusty Rose", this);
});

document.querySelector(".olive").addEventListener("click", function() {
    changeColor("green", "Sage Green", this);
});

document.querySelector(".blue").addEventListener("click", function() {
    changeColor("blue", "Sky Blue", this);
});

document.querySelector(".white").addEventListener("click", function() {
    changeColor("white", "Moonlight White", this);
});