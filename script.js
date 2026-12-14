// =========================================================
//  MyLento - Script landing page (index.html)
// =========================================================

// ---------- Slider logo partner ----------
$('.logos-slider').owlCarousel({
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000,
    margin: 10,
    nav: true,
    navText: ["<i class='fa-solid fa-arrow-left'></i>",
              "<i class='fa-solid fa-arrow-right'></i>"],
    responsive: {
        0:    { items: 1 },
        500:  { items: 2 },
        700:  { items: 3 },
        1000: { items: 5 }
    }
});

// ---------- Slider testimoni ----------
$('.testimonials-slider').owlCarousel({
    loop: true,
    autoplay: true,
    autoplayTimeout: 6000,
    margin: 10,
    nav: true,
    navText: ["<i class='fa-solid fa-arrow-left'></i>",
              "<i class='fa-solid fa-arrow-right'></i>"],
    responsive: {
        0:   { items: 1 },
        768: { items: 2 }
    }
});

// ---------- Newsletter ----------
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = newsletterForm.querySelector('.newsletter-msg');
        msg.textContent = 'Terima kasih! Anda sudah berlangganan newsletter MyLento.';
        newsletterForm.reset();
    });
}

// ---------- Tahun di footer ----------
const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}
