// HEADER DINÂMICO

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "#000";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.5)";

    } else {

        header.style.background = "rgba(0,0,0,.45)";
        header.style.boxShadow = "none";

    }

});


// REVELAR ELEMENTOS AO ROLAR

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});


document.querySelectorAll(
    ".card, .menu-item, .review-card, .stat-card, .jantinha-box"
).forEach(el => {

    observer.observe(el);

});


// CONTADORES ANIMADOS

const counters = document.querySelectorAll(".stat-card h3");

const animateCounter = (counter) => {

    const text = counter.innerText;

    if (text.includes("4.9")) {

        let count = 0;

        const interval = setInterval(() => {

            count += 0.1;

            counter.innerText = count.toFixed(1) + " ⭐";

            if (count >= 4.9) {

                counter.innerText = "4.9 ⭐";

                clearInterval(interval);

            }

        }, 40);

    }

    else if (text.includes("5000")) {

        let count = 0;

        const interval = setInterval(() => {

            count += 100;

            counter.innerText = "+" + count;

            if (count >= 5000) {

                counter.innerText = "+5000";

                clearInterval(interval);

            }

        }, 25);

    }

    else if (text.includes("100")) {

        let count = 0;

        const interval = setInterval(() => {

            count += 5;

            counter.innerText = count + "%";

            if (count >= 100) {

                counter.innerText = "100%";

                clearInterval(interval);

            }

        }, 40);

    }

};

const statsObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const h3 = entry.target.querySelector("h3");

            if (!entry.target.classList.contains("counted")) {

                animateCounter(h3);

                entry.target.classList.add("counted");

            }

        }

    });

}, {
    threshold: 0.5
});

document.querySelectorAll(".stat-card").forEach(card => {

    statsObserver.observe(card);

});


// EFEITO HOVER SUAVE

const hoverCards = document.querySelectorAll(
    ".card, .menu-item, .review-card"
);

hoverCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});


// SCROLL SUAVE PARA LINKS DO MENU

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const destino = document.querySelector(
            this.getAttribute("href")
        );

        if (destino) {

            destino.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// ANIMAÇÃO DE ENTRADA DO HERO

window.addEventListener("load", () => {

    const hero = document.querySelector(".hero-content");

    hero.style.opacity = "0";
    hero.style.transform = "translateY(40px)";

    setTimeout(() => {

        hero.style.transition = "1.2s";

        hero.style.opacity = "1";
        hero.style.transform = "translateY(0px)";

    }, 300);

});