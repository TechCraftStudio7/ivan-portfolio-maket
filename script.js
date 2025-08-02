// Mobile menu
document.querySelector('.burger').addEventListener('click', function() {
    document.querySelector('.nav').classList.toggle('active');
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            document.querySelector('.nav').classList.remove('active');
        }
    });
});

// Animate skills on scroll
function animateSkills() {
    document.querySelectorAll('.progress').forEach(progress => {
        const width = progress.getAttribute('data-width');
        progress.style.width = width + '%';
    });
}

// Check if skills section is in view
function checkSkills() {
    const skillsSection = document.querySelector('.skills');
    const position = skillsSection.getBoundingClientRect();

    if (position.top < window.innerHeight && position.bottom >= 0) {
        animateSkills();
        window.removeEventListener('scroll', checkSkills);
    }
}

window.addEventListener('scroll', checkSkills);

// Form submission
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Сообщение отправлено! Я свяжусь с вами в ближайшее время.');
    this.reset();
});

// Sticky header
window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
        document.querySelector('header').classList.add('sticky');
    } else {
        document.querySelector('header').classList.remove('sticky');
    }
});