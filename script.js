function verCardapio() {
    alert("Redirecionando para o cardápio 🍕");
    
    // Depois você pode usar:
    // window.location.href = "#cardapio";
}
let slides = document.querySelectorAll(".slide");
let dotsContainer = document.querySelector(".dots");
let currentIndex = 0;

// Criar dots dinamicamente
slides.forEach((_, index) => {
    let dot = document.createElement("span");
    dot.classList.add("dot");
    if(index === 0) dot.classList.add("active");

    dot.addEventListener("click", () => {
        showSlide(index);
    });

    dotsContainer.appendChild(dot);
});

let dots = document.querySelectorAll(".dot");

function showSlide(index) {
    slides[currentIndex].classList.remove("active");
    dots[currentIndex].classList.remove("active");

    currentIndex = index;

    slides[currentIndex].classList.add("active");
    dots[currentIndex].classList.add("active");
}

// Slide automático
setInterval(() => {
    let nextIndex = (currentIndex + 1) % slides.length;
    showSlide(nextIndex);
}, 4000);
const reveals = document.querySelectorAll('.reveal');

    function revealOnScroll() {
        const windowHeight = window.innerHeight;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;

            if (elementTop < windowHeight - 100) {
                reveal.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);

    // Executa ao carregar
    revealOnScroll();
