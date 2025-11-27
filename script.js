console.log("Hello, JavaScript!");
// Selecting elements
const btn = document.getElementById("colorBtn");
const message = document.getElementById("message");

// Array of random colors
const colors = ["#ff9999", "#99ccff", "#ccffcc", "#ffff99", "#ffccff"];

// Event listener for button click
btn.addEventListener("click", function () {
    // Pick a random color
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;

    // Update message
    message.textContent = "Background color changed!";
});

