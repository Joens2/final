
// PET STATS
let hunger = 50;
let happiness = 50;

// PET ELEMENTS
const petFace = document.getElementById("petFace");
const petMessage = document.getElementById("petMessage");

const hungerDisplay = document.getElementById("hunger");
const happinessDisplay = document.getElementById("happiness");


// UPDATE THE GAME DISPLAY
function updatePet() {
    
    if (hunger >= 0 && hunger <= 100) {
        console.log("all good pt1");
    } else if (hunger > 100) {
        hunger = 100;
    } else if (hunger < 0) {
        hunger = 0;
    }

    if (happiness >= 0 && happiness <= 100) {
        console.log("all good pt2")
    } else if (happiness > 100) {
        happiness = 100;
    } else if (happiness < 0) {
        happiness = 0;
    }
    
    hungerDisplay.textContent = hunger;
    happinessDisplay.textContent = happiness;
}

// FEED YOUR PET
function feedPet() {

    hunger = Math.min(100, hunger + 10);

    petFace.style.fontSize = "25px";
    petFace.textContent = "(✿◠‿◠)";
    petMessage.textContent = "Thank you for feeding me!";
    setTimeout(() => {
        petFace.textContent = "(ᵔᴥᵔ)"
        petMessage.textContent = "Hello! Let's play!"
        petFace.style.fontSize = "40px"
    }, 1000);
    
    updatePet();
}


// PLAY WITH YOUR PET
function playPet() {

    hunger = Math.min(100, hunger + 5);

    happiness = Math.min(100, happiness + 10);

    petFace.style.fontSize = "30px";
    petFace.textContent = "(✧ω✧)";
    petMessage.textContent = "Thank you for playing with me!";
    setTimeout(() => {
        petFace.textContent = "(ᵔᴥᵔ)"
        petMessage.textContent = "Hello! Let's play!"
        petFace.style.fontSize = "40px"
    }, 1000);
    
    updatePet();
}

// GIVE YOUR PET LOVE
function lovePet() {

    happiness = Math.min(100, happiness + 10);

    petFace.style.fontSize = "35px";
    petFace.textContent = "(♥ω♥)";
    petMessage.textContent = "Thank you for loving me!";
    setTimeout(() => {
        petFace.textContent = "(ᵔᴥᵔ)"
        petMessage.textContent = "Hello! Let's play!"
        petFace.style.fontSize = "40px"
    }, 1000);
    
    updatePet();
}

// CONNECT BUTTONS TO FUNCTIONS

document.getElementById("feedBtn").addEventListener("click", feedPet);
document.getElementById("playBtn").addEventListener("click", playPet);
document.getElementById("loveBtn").addEventListener("click", lovePet);

// DECREASE FOOD and LOVE OVER TIME
setInterval(function () {

    hunger = Math.max(0, hunger - 1);

    happiness = Math.max(0, happiness - Math.floor((100 - hunger)/15));

   updatePet();

}, 1000);

// START THE GAME
updatePet();
