
// Проверяем настройки анимации пользователя

const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

if (!reducedMotion) {

    // 1. Появление главного экрана

    const heroContent = document.querySelector('.hero-content');

    if (heroContent) {
        heroContent.animate([
            {
                opacity: 0,
                transform: 'translateY(60px)'
            },
            {
                opacity: 1,
                transform: 'translateY(0)'
            }
        ], {
            duration: 1200,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            fill: 'both'
        });
    }

    // 2. Появление блоков при скролле

    const elements = document.querySelectorAll(
        '.section h2, .section p, .label, .card, .contact h2'
    );

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {

                    const element = entry.target;

                    element.animate([
                        {
                            opacity: 0,
                            transform: 'translateY(50px)'
                        },
                        {
                            opacity: 1,
                            transform: 'translateY(0)'
                        }
                    ], {
                        duration: 900,
                        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                        fill: 'backwards'
                    });

                    element.style.opacity = '1';
                    observer.unobserve(element);
                }
            });
        },
        { threshold: 0.1 }
    );

    elements.forEach((element) => {
        element.style.opacity = '0';
        observer.observe(element);
    });

    // 3. Параллакс фотографии

    const hero = document.querySelector('.hero');
    const photo = document.querySelector('.hero-photo');

    if (hero && photo && window.innerWidth > 768) {

        window.addEventListener('scroll', () => {

            const rect = hero.getBoundingClientRect();

            if (rect.bottom > 0) {
                const offset = Math.max(0, -rect.top);

                photo.style.transform =
                    `translateY(${offset * 0.2}px) scale(1.03)`;
            }

        }, { passive: true });

    }

    // 4. Объёмный эффект карточек

    if (window.matchMedia('(pointer: fine)').matches) {

        document.querySelectorAll('.card').forEach(card => {

            card.addEventListener('mousemove', (event) => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const rotateX = (y - rect.height / 2) / -25;
                const rotateY = (x - rect.width / 2) / 25;

                card.style.transform =
                    `perspective(1000px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-5px)`;

            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });

        });

    }

}

// 5. Индикатор прокрутки страницы

const progressBar = document.createElement('div');

Object.assign(progressBar.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    height: '3px',
    width: '0%',
    background: '#ff571c',
    zIndex: '9999',
    pointerEvents: 'none'
});

document.body.appendChild(progressBar);

function updateProgress() {

    const totalHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = totalHeight > 0
        ? (window.scrollY / totalHeight) * 100
        : 0;

    progressBar.style.width =
        Math.min(100, Math.max(0, progress)) + '%';
}

window.addEventListener('scroll', updateProgress, {
    passive: true
});

window.addEventListener('resize', updateProgress);

updateProgress();

// Данные кейсов

const caseData = [
    {
        title: "Открытие",
        description: "Здесь будет описание открытия новых филиалов.",
        images: []
    },
    {
        title: "Коллаборации и UGC",
        description: "Здесь будет описание сотрудничества с брендами и блогерами.",
        images: []
    },
    {
        title: "Благотворительность",
        description: "Здесь будет описание благотворительных проектов.",
        images: []
    }
];

const caseModal = document.getElementById("caseModal");

let previousOverflow = "";

function openCase(index) {

    const item = caseData[index];

    document.getElementById("caseTitle")
        .textContent = item.title;

    document.getElementById("caseDescription")
        .textContent = item.description;

    const gallery = document.getElementById("caseGallery");

    gallery.replaceChildren();

    if (item.images.length === 0) {

        gallery.innerHTML = `
            <div class="case-placeholder"></div>
            <div class="case-placeholder"></div>
        `;

    } else {

        item.images.forEach(src => {
            const img = document.createElement("img");
            img.src = src;
            img.alt = item.title;
            gallery.appendChild(img);
        });

    }

    previousOverflow = document.body.style.overflow;

    caseModal.showModal();

    document.body.style.overflow = "hidden";
}

function closeCase() {
    caseModal.close();
}

caseModal.addEventListener("close", () => {
    document.body.style.overflow = previousOverflow;
});

// Закрытие при нажатии за пределами окна

caseModal.addEventListener("click", (event) => {
    if (event.target === caseModal) {
        closeCase();
    }
});
