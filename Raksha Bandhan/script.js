let currentPage = 0;

const pages =
    document.querySelectorAll(".page");

const dots =
    document.querySelectorAll(".dot");


/* SHOW PAGE */

function showPage(index) {

    pages.forEach((page, i) => {

        page.classList.remove("active");

        page.classList.remove("previous");


        if (i < index) {

            page.classList.add("previous");

        }


        if (i === index) {

            page.classList.add("active");

        }

    });


    dots.forEach((dot, i) => {

        dot.classList.toggle(
            "active",
            i === index
        );

    });

}


/* START SURPRISE */

function startSurprise() {

    createConfetti();

    currentPage = 1;

    showPage(currentPage);

}


/* NEXT PAGE */

function nextPage() {

    if (
        currentPage <
        pages.length - 1
    ) {

        currentPage++;

        showPage(currentPage);

        createConfetti();

    }

}


/* RESTART */

function restart() {

    currentPage = 0;

    showPage(currentPage);

}


/* CONFETTI */

function createConfetti() {

    for (
        let i = 0;
        i < 80;
        i++
    ) {

        const piece =
            document.createElement("div");


        piece.classList.add(
            "confetti"
        );


        piece.style.left =
            Math.random() * 100 +
            "vw";


        piece.style.animationDuration =
            (
                2 +
                Math.random() * 3
            ) + "s";


        piece.style.animationDelay =
            Math.random() * 1.5 +
            "s";


        piece.style.background =
            randomColor();


        piece.style.transform =
            `rotate(
                ${Math.random() * 360}deg
            )`;


        document.body.appendChild(
            piece
        );


        setTimeout(() => {

            piece.remove();

        }, 5000);

    }

}


/* RANDOM COLORS */

function randomColor() {

    const colors = [

        "#ff4db8",

        "#ffcc00",

        "#a855f7",

        "#ff6b9d",

        "#ffffff"

    ];


    return colors[
        Math.floor(
            Math.random() *
            colors.length
        )
    ];

}


/* FLOATING HEARTS */

function createHearts() {

    setInterval(() => {

        const heart =
            document.createElement("div");


        heart.className =
            "floating";


        heart.innerHTML =
            [
                "💖",
                "💕",
                "✨",
                "💗",
                "🌸"
            ][
                Math.floor(
                    Math.random() * 5
                )
            ];


        heart.style.left =
            Math.random() * 100 +
            "%";


        heart.style.animationDuration =
            (
                4 +
                Math.random() * 4
            ) + "s";


        document
            .querySelector(".app")
            .appendChild(heart);


        setTimeout(() => {

            heart.remove();

        }, 8000);

    }, 800);

}


createHearts();


/* DOT NAVIGATION */

dots.forEach((dot, index) => {

    dot.addEventListener(
        "click",
        () => {

            currentPage = index;

            showPage(currentPage);

        }
    );

});