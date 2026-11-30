function initializeCarousel(containerSelector, slideSelector, itemLabel) {
    const carousel = document.querySelector(containerSelector);
    if (!carousel) {
        return;
    }

    const slides = Array.from(carousel.querySelectorAll(slideSelector));
    const previousButton = carousel.querySelector('.prev');
    const nextButton = carousel.querySelector('.next');
    const indicators = carousel.querySelector('.slide-indicators');
    const status = carousel.querySelector('.slide-status');

    if (!slides.length || !previousButton || !nextButton || !indicators || !status) {
        console.error(`Não foi possível inicializar o carrossel de ${itemLabel.toLowerCase()}: estrutura incompleta.`);
        return;
    }

    let activeIndex = 0;
    const indicatorButtons = slides.map((slide, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-label', `Mostrar ${itemLabel.toLowerCase()} ${index + 1} de ${slides.length}`);
        button.addEventListener('click', () => showSlide(index));
        indicators.append(button);
        return button;
    });

    function showSlide(index) {
        activeIndex = (index + slides.length) % slides.length;

        slides.forEach((slide, slideIndex) => {
            slide.style.display = slideIndex === activeIndex ? 'block' : 'none';
            const counter = slide.querySelector('.numtexto');
            if (counter) {
                counter.textContent = `${slideIndex + 1} / ${slides.length}`;
            }
        });

        indicatorButtons.forEach((button, buttonIndex) => {
            button.classList.toggle('ativa', buttonIndex === activeIndex);
            if (buttonIndex === activeIndex) {
                button.setAttribute('aria-current', 'true');
            } else {
                button.removeAttribute('aria-current');
            }
        });

        status.textContent = `${itemLabel} ${activeIndex + 1} de ${slides.length}`;
    }

    previousButton.addEventListener('click', () => showSlide(activeIndex - 1));
    nextButton.addEventListener('click', () => showSlide(activeIndex + 1));

    carousel.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            showSlide(activeIndex - 1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            showSlide(activeIndex + 1);
        }
    });

    showSlide(activeIndex);
}

initializeCarousel('.certificados-container', '.cert-slides', 'Certificado');
initializeCarousel('.fotos-container', '.foto-slides', 'Foto');
