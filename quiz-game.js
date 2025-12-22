function openPageabout() {
    window.open("about.html", "_self");
}

function openPagegame() {
    window.open("quiz-levels.html", "_self");
}

function changeBackgroundRandom() {
    setInterval(() => {

        let darkColor = "#" + Math.floor(Math.random() * (0xFFFFFF - 0xAAAAAA) + 0xAAAAAA).toString(16);
        let lightColor = "#" + Math.floor(Math.random() * (0xFFFFFF - 0xAAAAAA) + 0xAAAAAA).toString(16);

        document.body.style.backgroundColor = darkColor;
        document.querySelector("#sec1").style.backgroundColor = lightColor;

    }, 1000);
}
