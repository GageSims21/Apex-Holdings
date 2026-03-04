// Fade in reveal
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
    const windowHeight = window.innerHeight;
    reveals.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// Smooth scroll for nav links
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (href.startsWith("#")) {
            const targetId = href.substring(1);
            document.getElementById(targetId).scrollIntoView({ behavior: 'smooth' });
        } else {
            window.location.href = href; // for links to other pages
        }
    });
});

// Hero button scroll
document.querySelector('.hero .btn').addEventListener('click', function(e) {
    e.preventDefault();
    document.getElementById('breaks').scrollIntoView({ behavior: 'smooth' });
});

// Contact form
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Message sent successfully.");
});

// Particles (gold + white snow)
window.onload = function() {
    const canvas = document.getElementById("particles");
    const ctx = canvas.getContext("2d");

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    let goldParticles = [];
    let snowParticles = [];

    // Gold particles
    for (let i = 0; i < 80; i++) {
        goldParticles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2,
            dx: (Math.random() - 0.5) * 0.3,
            dy: (Math.random() - 0.5) * 0.3
        });
    }

    // White snow particles (bigger + sway)
    for (let i = 0; i < 120; i++) {
        snowParticles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 3 + 2,
            dy: Math.random() * 1 + 0.5,
            dx: Math.random() * 0.5 - 0.25 // slight horizontal sway
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Gold particles
        ctx.fillStyle = "rgba(255,215,0,0.6)";
        goldParticles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
            p.x += p.dx;
            p.y += p.dy;
            if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
        });

        // Snow particles (white)
        ctx.fillStyle = "rgba(255,255,255,1)";
        snowParticles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
            p.y += p.dy;
            p.x += p.dx; // sway
            if (p.y > canvas.height) {
                p.y = -p.radius;
                p.x = Math.random() * canvas.width;
            }
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
        });

        requestAnimationFrame(animate);
    }

    animate();
};