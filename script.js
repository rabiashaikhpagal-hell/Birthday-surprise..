// ========== Start Website ==========
function startWebsite() {
    const loader = document.getElementById("loader");
    const main = document.getElementById("main");
    const music = document.getElementById("bgMusic");

    loader.style.opacity = "0";

    setTimeout(() => {
        loader.style.display = "none";
        main.style.display = "block";
        main.style.animation = "fadeIn 2s";
    }, 1000);

    music.play().catch(() => {
        console.log("Music autoplay blocked until user interaction.");
    });

    createSparkles();
    createHearts();
}

// ========== Hidden Surprise ==========
function showMessage() {
    const message = document.getElementById("hiddenMessage");

    message.style.display = "block";
    message.scrollIntoView({
        behavior: "smooth"
    });

    launchConfetti();
}

// ========== Floating Hearts ==========
function createHearts() {

    setInterval(() => {

        const heart = document.createElement("div");

        heart.innerHTML = "🤍";

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "100vh";
        heart.style.fontSize = (20 + Math.random() * 20) + "px";
        heart.style.opacity = "0.8";
        heart.style.pointerEvents = "none";
        heart.style.transition = "all 8s linear";
        heart.style.zIndex = "999";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.style.top = "-100px";
            heart.style.opacity = "0";
        }, 100);

        setTimeout(() => {
            heart.remove();
        }, 8000);

    }, 800);

}

// ========== Golden Sparkles ==========
function createSparkles() {

    setInterval(() => {

        const sparkle = document.createElement("div");

        sparkle.innerHTML = "✨";

        sparkle.style.position = "fixed";
        sparkle.style.left = Math.random() * 100 + "vw";
        sparkle.style.top = Math.random() * 100 + "vh";
        sparkle.style.fontSize = (12 + Math.random() * 18) + "px";
        sparkle.style.opacity = "0.9";
        sparkle.style.pointerEvents = "none";
        sparkle.style.zIndex = "998";

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.style.opacity = "0";
        }, 1500);

        setTimeout(() => {
            sparkle.remove();
        }, 2500);

    }, 300);

}

// ========== Simple Confetti ==========
function launchConfetti() {

    for (let i = 0; i < 120; i++) {

        const confetti = document.createElement("div");

        confetti.innerHTML = ["✨","🌷","🤍","💖"][Math.floor(Math.random()*4)];

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-20px";
        confetti.style.fontSize = (18 + Math.random() * 14) + "px";
        confetti.style.transition = "transform 4s linear, top 4s linear";
        confetti.style.pointerEvents = "none";
        confetti.style.zIndex = "1000";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.style.top = "110vh";
            confetti.style.transform = `rotate(${Math.random() * 720}deg)`;
        }, 50);

        setTimeout(() => {
            confetti.remove();
        }, 4200);
    }

}

// ========== Image Fade Effect ==========
window.addEventListener("load", () => {

    const images = document.querySelectorAll(".grid img");

    images.forEach((img, index) => {

        img.style.opacity = "0";
        img.style.transform = "translateY(30px)";

        setTimeout(() => {

            img.style.transition = "1s";
            img.style.opacity = "1";
            img.style.transform = "translateY(0px)";

        }, index * 150);

    });

});