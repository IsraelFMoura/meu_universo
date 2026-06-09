// ==========================================
// PARÂMETROS DE CONFIGURAÇÃO
// ==========================================
const CONFIG = {
    STAR_COUNT: 8000,
    NEBULA_COUNT: 14,
    PARTICLE_COUNT: 400,
    ZOOM_MIN: 0.5,
    ZOOM_MAX: 4.0,
    COLORS: {
        nebulas: ['255,80,120', '100,120,255', '255,170,80', '180,80,255'],
        spaceGrad: ['#081018', '#040812', '#010205']
    }
};

// ==========================================
// INITIALIZATION & RESPONSIVE SCALE
// ==========================================
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

// Multiplicador dinâmico: define uma escala menor para telas pequenas (Mobile)
let scaleFactor = 1;

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Se a tela for menor que 768px (Mobile), reduz a escala das órbitas e planetas pela metade
    if (canvas.width < 768) {
        scaleFactor = Math.min(canvas.width / 900, 0.65); 
    } else {
        scaleFactor = 1;
    }
}
resize();
window.addEventListener('resize', resize);

// ==========================================
// CAMERA SYSTEM (Foco Removido)
// ==========================================
const camera = {
    zoom: 1,
    targetZoom: 1,
    smoothness: 0.06
};

window.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (e.deltaY > 0) {
        camera.targetZoom *= 0.94;
    } else {
        camera.targetZoom *= 1.08;
    }
    camera.targetZoom = Math.max(CONFIG.ZOOM_MIN, Math.min(CONFIG.ZOOM_MAX, camera.targetZoom));
}, { passive: false });

// ==========================================
// DATA POPULATION
// ==========================================
const stars = [];
for (let i = 0; i < CONFIG.STAR_COUNT; i++) {
    stars.push({
        x: (Math.random() - 0.5) * 8000,
        y: (Math.random() - 0.5) * 8000,
        radius: Math.random() * 1.7,
        depth: Math.random() * 6 + 1,
        alpha: Math.random(),
        twinkle: Math.random() * Math.PI * 2
    });
}

const nebulas = [];
for (let i = 0; i < CONFIG.NEBULA_COUNT; i++) {
    nebulas.push({
        x: (Math.random() - 0.5) * 4000,
        y: (Math.random() - 0.5) * 4000,
        radius: 300 + Math.random() * 500,
        color: CONFIG.COLORS.nebulas[Math.floor(Math.random() * CONFIG.COLORS.nebulas.length)],
        speed: (Math.random() * 0.1) + 0.02,
        angle: Math.random() * Math.PI * 2
    });
}

const particles = [];
for (let i = 0; i < CONFIG.PARTICLE_COUNT; i++) {
    particles.push({
        x: (Math.random() - 0.5) * 5000,
        y: (Math.random() - 0.5) * 5000,
        size: Math.random() * 2,
        speed: Math.random() * 0.2
    });
}

// ==========================================
// HERO PLANETS PREMIUM HD
// ==========================================
const heroPlanets = [
    {
        name: "Homem-Aranha",
        color: "#ff2d55",
        image: "img/01.jpg",
        radius: 95,
        orbit: 420,
        speed: 0.0028,
        angle: 0,
        text: "Gleyciane, em qualquer universo eu sempre escolheria você ❤️"
    },
    {
        name: "Homem de Ferro",
        color: "#f7b733",
        image: "img/02.jpg",
        radius: 100,
        orbit: 620,
        speed: 0.0018,
        angle: 1,
        text: "Meu reator só bate por você ✨"
    },
    {
        name: "Thor",
        color: "#4facfe",
        image: "img/03.jpg",
        radius: 96,
        orbit: 830,
        speed: 0.0015,
        angle: 2,
        text: "Nem os trovões superam o que sinto ⚡"
    },
    {
        name: "Capitão América",
        color: "#5dade2",
        image: "img/foto01.jpg",
        radius: 92,
        orbit: 1040,
        speed: 0.0012,
        angle: 3,
        text: "Meu coração sempre encontra você 🛡️"
    },
    {
        name: "Pantera Negra",
        color: "#8e44ad",
        image: "img/foto02.jpg",
        radius: 98,
        orbit: 1260,
        speed: 0.0011,
        angle: 4,
        text: "Você é meu vibranium 💜"
    },
    {
        name: "Doutor Estranho",
        color: "#f39c12",
        image: "img/foto03.jpg",
        radius: 95,
        orbit: 1450,
        speed: 0.0010,
        angle: 5,
        text: "Em milhões de universos, eu escolheria você ✨"
    }
];

heroPlanets.forEach(hero => {
    hero.img = new Image();
    hero.img.src = hero.image;
});

// =====================
// CINEMATIC EFFECTS
// =====================
const meteors = [];

function spawnMeteor(){
    meteors.push({
        x: Math.random() * canvas.width,
        y: -100,
        size: Math.random() * 3 + 1,
        speedX: -12 - Math.random()*8,
        speedY: 8 + Math.random()*6,
        alpha: 1,
        length: 180 + Math.random()*120
    });
}

setInterval(() => {
    if(Math.random() > 0.55){
        spawnMeteor();
    }
}, 3500);

const coreParticles = [];
for(let i=0;i<160;i++){
    coreParticles.push({
        angle: Math.random() * Math.PI * 2,
        distance: Math.random() * 220,
        speed: 0.002 + Math.random() * 0.006,
        size: Math.random() * 2.5 + 0.5,
        alpha: Math.random()
    });
}

// =====================
// CARD PREMIUM (Responsivo)
// =====================
const card = document.createElement("div");
card.style.position = "fixed";
card.style.width = "calc(100% - 40px)"; // Responsivo no mobile
card.style.maxWidth = "320px";
card.style.padding = "20px";
card.style.borderRadius = "24px";
card.style.backdropFilter = "blur(25px)";
card.style.webkitBackdropFilter = "blur(25px)";
card.style.background = "rgba(20,20,35,0.65)";
card.style.border = "1px solid rgba(255,255,255,0.12)";
card.style.boxShadow = "0 30px 80px rgba(0,0,0,0.45)";
card.style.color = "#fff";
card.style.zIndex = "999";
card.style.opacity = "0";
card.style.pointerEvents = "none";
card.style.transition = "all .5s cubic-bezier(.2,.8,.2,1)";
card.style.transform = "translateY(30px) scale(.95)";
document.body.appendChild(card);

let cardTimeout;

function openHeroCard(hero, x, y){
    clearTimeout(cardTimeout);
    card.innerHTML = `
    <div style="display:flex; align-items:center; gap:15px;">
        <img src="${hero.image}" style="width:65px; height:65px; border-radius:50%; object-fit:cover; border:2px solid ${hero.color};">
        <div style="flex:1;">
            <h2 style="margin:0; font-size:18px; font-weight:700;">${hero.name}</h2>
            <p style="opacity:.8; margin-top:6px; line-height:1.4; font-size:13px;">${hero.text}</p>
        </div>
    </div>
    `;

    let posX = Math.min(x, window.innerWidth - (card.offsetWidth || 340));
    let posY = Math.min(y, window.innerHeight - 180);

    if(posX < 15) posX = 15;
    if(posY < 15) posY = 15;

    card.style.left = posX + "px";
    card.style.top = posY + "px";
    card.style.opacity = "1";
    card.style.transform = "translateY(0) scale(1)";

    cardTimeout = setTimeout(()=>{
        card.style.opacity="0";
        card.style.transform = "translateY(30px) scale(.95)";
    },4500);
}

// ==========================================
// RENDER FUNCTIONS
// ==========================================
function drawSpaceBackground() {
    const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width
    );
    gradient.addColorStop(0, CONFIG.COLORS.spaceGrad[0]);
    gradient.addColorStop(0.4, CONFIG.COLORS.spaceGrad[1]);
    gradient.addColorStop(1, CONFIG.COLORS.spaceGrad[2]);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawNebulas() {
    nebulas.forEach(n => {
        n.angle += n.speed * 0.001;
        const x = canvas.width / 2 + n.x * camera.zoom + Math.cos(n.angle) * 50;
        const y = canvas.height / 2 + n.y * camera.zoom + Math.sin(n.angle) * 50;

        const grad = ctx.createRadialGradient(x, y, 0, x, y, n.radius * camera.zoom);
        grad.addColorStop(0, `rgba(${n.color},0.12)`);
        grad.addColorStop(0.4, `rgba(${n.color},0.06)`);
        grad.addColorStop(1, `rgba(${n.color},0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, n.radius * camera.zoom, 0, Math.PI * 2);
        ctx.fill();
    });
}

function drawStars(time) {
    stars.forEach(star => {
        const parallax = 1 / star.depth;
        const x = canvas.width / 2 + star.x * parallax * camera.zoom;
        const y = canvas.height / 2 + star.y * parallax * camera.zoom;

        if (x < -100 || x > canvas.width + 100 || y < -100 || y > canvas.height + 100) return;

        const twinkle = Math.sin(time * 0.001 + star.twinkle) * 0.5 + 0.5;

        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${0.15 + twinkle * 0.8})`;
        ctx.shadowBlur = 8 + twinkle * 8;
        ctx.shadowColor = 'rgba(255,255,255,.9)';
        ctx.arc(x, y, star.radius * (camera.zoom * 0.3 + 1), 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.shadowBlur = 0;
}

function drawParticles() {
    particles.forEach(p => {
        p.y += p.speed;
        if (p.y > 2500) p.y = -2500;

        const x = canvas.width / 2 + p.x * camera.zoom;
        const y = canvas.height / 2 + p.y * camera.zoom;

        ctx.beginPath();
        ctx.fillStyle = 'rgba(255,215,140,0.4)';
        ctx.arc(x, y, p.size * camera.zoom, 0, Math.PI * 2);
        ctx.fill();
    });
}

function drawCenter(time) {
    const pulse = 1 + Math.sin(time * 0.002) * 0.08;
    const x = canvas.width / 2;
    const y = canvas.height / 2;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    const glow = ctx.createRadialGradient(x, y, 0, x, y, 280 * camera.zoom * scaleFactor);
    glow.addColorStop(0, 'rgba(255,215,130,.45)');
    glow.addColorStop(1, 'rgba(255,215,130,0)');

    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, 280 * pulse * camera.zoom * scaleFactor, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

function drawHeroPlanets(time){
    heroPlanets.forEach(hero=>{
        hero.angle += hero.speed;

        // Aplicado o scaleFactor nas órbitas para mobile
        const px = canvas.width/2 + Math.cos(hero.angle) * hero.orbit * camera.zoom * scaleFactor;
        const py = canvas.height/2 + Math.sin(hero.angle) * hero.orbit * 0.55 * camera.zoom * scaleFactor;

        hero.screenX = px;
        hero.screenY = py;

        // Aplicado o scaleFactor no tamanho do planeta para mobile
        const radius = hero.radius * camera.zoom * scaleFactor;

        // orbita
        ctx.beginPath();
        ctx.strokeStyle = "rgba(255,255,255,.06)";
        ctx.lineWidth = 1;
        ctx.ellipse(
            canvas.width/2,
            canvas.height/2,
            hero.orbit * camera.zoom * scaleFactor,
            hero.orbit * 0.55 * camera.zoom * scaleFactor,
            0,0,Math.PI*2
        );
        ctx.stroke();

        // glow externo
        ctx.save();
        const glow = ctx.createRadialGradient(px, py, 0, px, py, radius * 2.6);
        glow.addColorStop(0, hero.color + "88");
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(px, py, radius * 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // planeta vidro
        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.clip();

        ctx.fillStyle = "rgba(15, 15, 25, 0.6)";
        ctx.fill();

        if(hero.img.complete && hero.img.naturalWidth !== 0){
            ctx.drawImage(
                hero.img,
                px - radius,
                py - radius,
                radius * 2,
                radius * 2
            );
        }
        ctx.restore();

        // sombra esférica
        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.clip();
        
        const sphereShadow = ctx.createRadialGradient(
            px - radius * .25, py - radius * .3, radius * .15,
            px, py, radius
        );
        sphereShadow.addColorStop(0, "rgba(255,255,255,.12)");
        sphereShadow.addColorStop(.55, "transparent");
        sphereShadow.addColorStop(1, "rgba(0,0,0,.75)");

        ctx.fillStyle = sphereShadow;
        ctx.fillRect(px-radius, py-radius, radius*2, radius*2);
        ctx.restore();

        // reflexo vidro
        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.clip();
        ctx.beginPath();
        ctx.ellipse(px - radius*.25, py - radius*.35, radius*.32, radius*.16, -.4, 0, Math.PI*2);
        ctx.fillStyle = "rgba(255,255,255,.25)";
        ctx.fill();
        ctx.restore();

        // borda neon
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.strokeStyle = hero.color;
        ctx.lineWidth = 2;
        ctx.shadowBlur = 25;
        ctx.shadowColor = hero.color;
        ctx.stroke();
        ctx.shadowBlur = 0;
    });
}

function drawMeteors() {
    meteors.forEach((m, index) => {
        m.x += m.speedX;
        m.y += m.speedY;
        m.alpha -= 0.0035;

        const gradient = ctx.createLinearGradient(
            m.x, m.y,
            m.x + m.length, m.y - m.length
        );

        gradient.addColorStop(0, `rgba(255,255,255,${m.alpha})`);
        gradient.addColorStop(1, 'rgba(255,255,255,0)');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = m.size;

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x + m.length, m.y - m.length);
        ctx.stroke();

        if (m.alpha <= 0 || m.x < -300) {
            meteors.splice(index, 1);
        }
    });
}

function drawLensFlare(time) {
    const x = canvas.width / 2;
    const y = canvas.height / 2;

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const pulse = 1 + Math.sin(time * 0.0015) * 0.06;

    ctx.beginPath();
    const flare = ctx.createRadialGradient(x, y, 0, x, y, 320 * pulse * scaleFactor);
    flare.addColorStop(0, 'rgba(255,215,130,.18)');
    flare.addColorStop(0.4, 'rgba(255,180,90,.08)');
    flare.addColorStop(1, 'transparent');

    ctx.fillStyle = flare;
    ctx.arc(x, y, 320 * pulse * scaleFactor, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

function drawGleycianeCore(time) {
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const pulse = 1 + Math.sin(time * 0.002) * 0.04;

    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 240 * scaleFactor);
    glow.addColorStop(0, 'rgba(255,210,120,.26)');
    glow.addColorStop(1, 'transparent');

    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, 240 * pulse * scaleFactor, 0, Math.PI * 2);
    ctx.fill();

    coreParticles.forEach(p => {
        p.angle += p.speed;
        const px = cx + Math.cos(p.angle) * p.distance * scaleFactor;
        const py = cy + Math.sin(p.angle) * p.distance * 0.65 * scaleFactor;

        ctx.beginPath();
        ctx.fillStyle = `rgba(255,215,140,${p.alpha})`;
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowBlur = 30;
    ctx.shadowColor = "rgba(255,215,140,.9)";
    
    ctx.fillStyle = "#f6d98d";
    
    // Fonte Responsiva: Encolhe no celular automaticamente
    let fontSizeTitle = Math.max(32, 64 * scaleFactor);
    let fontSizeSub = Math.max(14, 22 * scaleFactor);

    ctx.font = `700 ${fontSizeTitle}px serif`;
    ctx.fillText("✨ Gleyciane ✨", cx, cy - 10);

    ctx.shadowBlur = 12;
    ctx.font = `300 ${fontSizeSub}px sans-serif`;
    ctx.fillStyle = "rgba(255,255,255,.75)";
    ctx.fillText("O centro do meu universo", cx, cy + (fontSizeTitle * 0.7));
    ctx.restore();
}

// =====================
// INTERACTIVE EVENTS (Touch Support Integrado)
// =====================
function handleInteraction(clientX, clientY) {
    heroPlanets.forEach(hero => {
        const dist = Math.hypot(clientX - hero.screenX, clientY - hero.screenY);
        const radius = hero.radius * camera.zoom * scaleFactor;

        if(dist < radius){
            openHeroCard(hero, clientX + 20, clientY);
        }
    });
}

window.addEventListener("click", (e) => {
    handleInteraction(e.clientX, e.clientY);
});

window.addEventListener("touchstart", (e) => {
    const touch = e.touches[0];
    if (touch) handleInteraction(touch.clientX, touch.clientY);
});

// ==========================================
// ANIMATION ENGINE LOOP
// ==========================================
function animate(time) {
    camera.zoom += (camera.targetZoom - camera.zoom) * camera.smoothness;

    drawSpaceBackground();
    drawNebulas(time);
    drawStars(time);
    drawParticles(time);
    drawCenter(time);
    drawHeroPlanets(time);
    drawMeteors();
    drawLensFlare(time);
    drawGleycianeCore(time);

    requestAnimationFrame(animate);
}

animate(0);