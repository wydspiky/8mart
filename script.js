// ── 1. BOKEH BACKGROUND (Warm/Romantic) ──
(function initBokeh() {
    const canvas = document.getElementById('bokeh');
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    const resize = () => {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    };

    const makeParticle = () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 5 + 2,
        alpha: Math.random() * 0.3 + 0.1,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        hue: Math.random() < 0.5 ? 350 : 40, // Pinks and Golds
    });

    const draw = () => {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => {
            ctx.beginPath();
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2);
            g.addColorStop(0, `hsla(${p.hue}, 100%, 85%, ${p.alpha})`);
            g.addColorStop(1, 'transparent');
            ctx.fillStyle = g;
            ctx.arc(p.x, p.y, p.r * 2, 0, Math.PI * 2);
            ctx.fill();
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0 || p.x > W) p.vx *= -1;
            if (p.y < 0 || p.y > H) p.vy *= -1;
        });
        requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    particles = Array.from({length: 60}, makeParticle);
    draw();
})();

// ── 2. FLOATING HEARTS ──
(function initHearts() {
    const bg = document.getElementById('heartBg');
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerHTML = '❤';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
            heart.style.fontSize = (Math.random() * 10 + 10) + 'px';
            bg.appendChild(heart);
        }, i * 600);
    }
})();

// ── 3. SVG PETAL GENERATION ──
(function generatePetals() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const outerGroup = document.getElementById('outerPetals');
    const innerGroup = document.getElementById('innerPetals');

    const getPath = (w, h) => `M0,0 C-${w},-${h*0.2} -${w},-${h*0.7} 0,-${h} C${w},-${h*0.7} ${w},-${h*0.2} 0,0 Z`;

    for (let i = 0; i < 6; i++) {
        // Outer Petals
        const g = document.createElementNS(svgNS, 'g');
        g.setAttribute('transform', `rotate(${i * 60})`);
        const p = document.createElementNS(svgNS, 'path');
        p.setAttribute('d', getPath(28, 85));
        p.setAttribute('fill', 'url(#petalGrad)');
        p.setAttribute('filter', 'url(#petalShadow)');
        p.setAttribute('transform', 'translate(0, -15)');
        g.appendChild(p);
        outerGroup.appendChild(g);

        // Inner Petals
        const g2 = document.createElementNS(svgNS, 'g');
        g2.setAttribute('transform', `rotate(${i * 60 + 30})`);
        const p2 = document.createElementNS(svgNS, 'path');
        p2.setAttribute('d', getPath(22, 70));
        p2.setAttribute('fill', 'url(#innerPetalGrad)');
        p2.setAttribute('transform', 'translate(0, -10)');
        g2.appendChild(p2);
        innerGroup.appendChild(g2);
    }
})();

// ── 4. CLICK INTERACTION & VIDEO DELAY ──
const btn = document.getElementById('flowerBtn');
const video = document.getElementById('bloomVideo');
let bloomed = false;
let animating = false;

function setFlowerState(isOpen) {
    const outer = document.querySelectorAll('#outerPetals g');
    const inner = document.querySelectorAll('#innerPetals g');
    outer.forEach((g, i) => {
        g.style.transition = "transform 1.2s cubic-bezier(0.4, 0, 0.2, 1)";
        g.style.transform = `rotate(${i * 60}deg) scale(${isOpen ? 1 : 0.2})`;
    });
    inner.forEach((g, i) => {
        g.style.transition = "transform 1.2s 0.1s cubic-bezier(0.4, 0, 0.2, 1)";
        g.style.transform = `rotate(${i * 60 + 30}deg) scale(${isOpen ? 1 : 0.1})`;
    });
}

// Start closed
setFlowerState(false);

btn.addEventListener('click', () => {
    if (animating) return;
    animating = true;

    if (!bloomed) {
        // 1. Setup video layout
        video.style.display = "block";
        video.style.opacity = "0";
        video.currentTime = 0;

        // 2. Play immediately (Browser requirement)
        video.play().catch(e => console.log("Video wait for user interaction"));

        // 3. Visual delay (Video fades in after 1s)
        setTimeout(() => {
            video.style.opacity = "1";
        }, 1000);

        // Bloom flower
        btn.classList.add('blooming', 'bloomed');
        setFlowerState(true);
        bloomed = true;
    } else {
        // Fade out and hide
        video.style.opacity = "0";
        setTimeout(() => {
            video.pause();
            video.style.display = "none";
        }, 1000);

        setFlowerState(false);
        btn.classList.remove('bloomed');
        bloomed = false;
    }

    setTimeout(() => {
        animating = false;
        btn.classList.remove('blooming');
    }, 1500);
});