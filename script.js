function playSound(audio){
    if(!audio) return;
    audio.currentTime = 0;
    audio.play().catch(err => console.log("Sound blocked:", err));
}

const card = document.getElementById("card");
const cardImage = document.getElementById("cardImage");
const progressBars = document.querySelectorAll(".progress-bar div");

const tinderScreen = document.getElementById("tinderScreen");
const matchScreen = document.getElementById("matchScreen");
const memoryScreen = document.getElementById("memoryScreen");

const swipeSound = document.getElementById("swipeSound");
const matchSound = document.getElementById("matchSound");
const bgMusic = document.getElementById("bgMusic");

/* ================== รูป ================== */

const images = ["img1.jpg","img2.jpg","img3.jpg","img4.jpg"];
let currentIndex = 0;

function updateProgress() {
    progressBars.forEach((bar, index) => {
        bar.style.background =
            index <= currentIndex
                ? "white"
                : "rgba(255,255,255,0.3)";
    });
}

updateProgress();

cardImage.addEventListener("click", () => {
    if (currentIndex < images.length - 1) {
        currentIndex++;
        cardImage.src = images[currentIndex];
        updateProgress();
        playSound(swipeSound);
    } else {
        like();
    }
});

/* ================== Swipe ================== */

let startX = 0;
let currentX = 0;
let isDragging = false;

if(card){

card.addEventListener("mousedown", startDrag);
card.addEventListener("touchstart", startDrag);

function startDrag(e){
    isDragging = true;
    startX = e.type.includes("touch") 
        ? e.touches[0].clientX 
        : e.clientX;

    card.style.transition = "none";
}

document.addEventListener("mousemove", drag);
document.addEventListener("touchmove", drag);

function drag(e){
    if(!isDragging) return;

    let clientX = e.type.includes("touch")
        ? e.touches[0].clientX
        : e.clientX;

    currentX = clientX - startX;

    card.style.transform =
        `translateX(${currentX}px) rotate(${currentX/15}deg)`;
}

document.addEventListener("mouseup", endDrag);
document.addEventListener("touchend", endDrag);

function endDrag(){
    if(!isDragging) return;
    isDragging = false;

    card.style.transition = "0.3s ease";

    if(currentX > 120){
        like();
    } 
    else if(currentX < -120){
        nope();
    } 
    else {
        card.style.transform = "none";
    }

    currentX = 0;
}

}

/* ================== ปุ่ม ================== */

function like(){
    playSound(matchSound);

    card.style.transform = "translateX(500px) rotate(20deg)";
    card.style.opacity = "0";

    setTimeout(()=>{
        tinderScreen.style.display = "none";
        matchScreen.style.display = "flex";
    },300);
}

function nope(){
    playSound(swipeSound);

    card.style.transform = "translateX(-500px) rotate(-20deg)";
    card.style.opacity = "0";

    setTimeout(()=>{
        card.style.transform = "none";
        card.style.opacity = "1";
    },300);
}

function showMemory(){
    matchScreen.style.display = "none";
    memoryScreen.style.display = "flex";

    playSound(bgMusic);
}
