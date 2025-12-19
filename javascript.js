function setGreen() {
    document.body.style.backgroundColor = "green";
}

function setBlue() {
    document.body.style.backgroundColor = "blue";
}

function setYellow() {
    document.body.style.backgroundColor = "yellow";
}

function setRandomColor() {
    const colors = [
        "red",
        "purple",
        "orange",
        "pink",
        "brown",
        "black",
        "gray",
        "cyan"
    ];

    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
}
