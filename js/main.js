document.addEventListener("DOMContentLoaded", function() {
    
    // Navbar scroll effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('bg-[#0A0A0A]/90', 'backdrop-blur-md', 'shadow-lg');
            nav.classList.remove('glass-card');
        } else {
            nav.classList.remove('bg-[#0A0A0A]/90', 'backdrop-blur-md', 'shadow-lg');
            nav.classList.add('glass-card');
        }
    });

    // Scroll Animation (Fade-in elements as you scroll)
    const faders = document.querySelectorAll('section');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        fader.classList.add('fade-in');
        appearOnScroll.observe(fader);
    });
});