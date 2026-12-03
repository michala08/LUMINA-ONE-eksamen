// Finder de relevante elementer i html'en
const mainImage = document.querySelector("#product-main");
const backImage = document.querySelector("#product-back");
const lifestyleImage = document.querySelector("#product-lifestyle");
const colorName = document.querySelector("#color-name");

const buttons = document.querySelectorAll(".color-pickerbox .color");

// changecolor er en funktion, der er genanvendelig og skifter alle tre billeder og teksten, når brugeren klikker på en farveknap. 
// Den tager tre parametre: farven, navnet og knappen, der blev klikket på.
function changeColor(color, name, button) {

// .src = ændrer billederne til den valgte farve
    mainImage.src = `Images/produktimages2/${color}-front.png`;

    backImage.src = `Images/produktimages2/${color}-back.png`;

    lifestyleImage.src = `Images/produktimages2/${color}-lifestyle.png`;

// .textcontent = ændrer teksten til den valgte farve    
    colorName.textContent = name; 

// Fjerner stroke fra de andre farver.
    buttons.forEach(btn => btn.classList.remove("active"));

// Tilføjer stroke til den valgte farve.
    button.classList.add("active");
}

// add event listeners registrere når brugeren klikker på farveknapperne 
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




// Anmeldelser slider

const anmendelser = document.querySelector(".anmendelser");

const venstreKnap = document.querySelector(".knapperPilot .button-left");
const hoejreKnap = document.querySelector(".knapperPilot .button-right");

// Næste anmeldelse
// appenChild flytter den første anmeldelse om bagest (1 gang til siden, ved siden af den midterste anmeldelse)
hoejreKnap.addEventListener("click", function () {
    anmendelser.appendChild(anmendelser.firstElementChild);
});

// Forrige anmeldelse
venstreKnap.addEventListener("click", function () {
    anmendelser.prepend(anmendelser.lastElementChild);
});


// Farvevælger til Grab N' Go

// querySelectorALL finder alle matchende elementer.
const grabButtons = document.querySelectorAll(".farvergrab button");

// querySelector finder det første matchende element.
const grabImage = document.querySelector(".grab-image img");
const grabColorName = document.querySelector(".farvelinjer strong");

// forEach gennemgår alle elementerne i vores samling, ét ad gangen, så man kan genbruge koden
grabButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // skifter billederne 
        grabImage.src = button.dataset.image;

        // skifter teksten til den valgte farve
        grabColorName.textContent = button.dataset.color;

    });

});