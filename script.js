// Header background on scroll
window.addEventListener('scroll', function () {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(5, 16, 14, 0.98)';
    } else {
        header.style.backgroundColor = 'linear-gradient(to bottom, rgba(5,16,14,0.95), transparent)';
    }
});

// Preloader Logic
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            document.body.classList.remove('loading');
        }, 2000); // 2 second delay for dramatic effect
    }
});

// Form Submission Logic
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Collect data
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        const model = document.getElementById('model').value;

        // In a real application, you would send this to a backend.
        // For now, we'll simulate a success.
        console.log('Form Submitted:', { name, phone, email, model });

        // Show success message (Premium Alert)
        alert(`Teşekkürler Sayın ${name}.\n\nTalebiniz alınmıştır. Özel temsilcimiz en kısa sürede ${phone} numarasından sizinle iletişime geçecektir.`);

        contactForm.reset();
    });
}

document.body.classList.add('loading');

// Lightbox Code
document.addEventListener('DOMContentLoaded', () => {
    // Create Modal Element if it doesn't exist (or just use the one we'll add to HTML, 
    // but better to create it dynamically to be safe or rely on HTML)
    // For this approach, I'll rely on the HTML I will inject next.

    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('img01');
    const captionText = document.getElementById('caption');
    const closeBtn = document.getElementsByClassName('close')[0];

    // Get all images that should be zoomable
    // Specifically targeting interior and potentially adding class to others
    const images = document.querySelectorAll('.interior-image img, .hero');
    // Note: Hero is a background image, cannot standardly lightbox it simply without changing method.
    // For now, let's target images in 'img' tags.
    const zoomableImages = document.querySelectorAll('img');

    zoomableImages.forEach(img => {
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', function () {
            modal.style.display = 'block';
            modalImg.src = this.src;
            captionText.innerHTML = this.alt;
        });
    });

    // Close functionality
    if (closeBtn) {
        closeBtn.onclick = function () {
            modal.style.display = 'none';
        }
    }

    // Close on click outside
    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    }

    // Escape key close
    document.addEventListener('keydown', function (event) {
        if (event.key === "Escape") {
            modal.style.display = "none";
        }
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.spec-card, .interior-text').forEach(el => {
        el.style.opacity = '0'; // Initial state
        el.classList.add('fade-in'); // Reusing the animation class logic but need to trigger it
        // Reset animation for observer
        el.style.animation = 'none';
        el.offsetHeight; /* trigger reflow */
        el.style.animation = null;

        // Actually better to just use a class 'hidden' then swap.
        // Simplified:
        // observer.observe(el); 
    });
});
