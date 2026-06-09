// ==========================================
// PARÂMETROS DE CONFIGURAÇÃO 
// ==========================================
const isMobile = window.innerWidth < 768 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

const CONFIG = {
    STAR_COUNT: isMobile ? 1500 : 6000,     
    NEBULA_COUNT: isMobile ? 6 : 14,        
    PARTICLE_COUNT: isMobile ? 100 : 350,   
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

let scaleFactor = 1;

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    if (canvas.width < 768) {
        scaleFactor = Math.min(canvas.width / 900, 0.65); 
    } else {
        scaleFactor = 1;
    }
}
resize();
window.addEventListener('resize', resize);

// ==========================================
// CAMERA SYSTEM (Com suporte a Touch Pinch Zoom)
// ==========================================
const camera = {
    zoom: 1,
    targetZoom: 1,
    smoothness: 0.06
};

// Controle de Zoom via mouse (PC)
window.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (e.deltaY > 0) {
        camera.targetZoom *= 0.94;
    } else {
        camera.targetZoom *= 1.08;
    }
    camera.targetZoom = Math.max(CONFIG.ZOOM_MIN, Math.min(CONFIG.ZOOM_MAX, camera.targetZoom));
}, { passive: false });

// Controle de Zoom via gestos com dois dedos (Celular)
let initialTouchDist = null;

window.addEventListener('touchmove', (e) => {
    if (e.touches.length === 2) {
        e.preventDefault(); // Impede o navegador de dar aquele zoom de página quebrado
        
        // Calcula a distância atual entre os dois dedos na tela
        const dist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
        );

        if (initialTouchDist === null) {
            initialTouchDist = dist;
        } else {
            // Calcula o multiplicador com base no movimento dos dedos
            const factor = dist / initialTouchDist;
            if (factor > 1) {
                camera.targetZoom *= 1.03; // Dando zoom (afastando os dedos)
            } else if (factor < 1) {
                camera.targetZoom *= 0.97; // Tirando zoom (juntando os dedos)
            }
            camera.targetZoom = Math.max(CONFIG.ZOOM_MIN, Math.min(CONFIG.ZOOM_MAX, camera.targetZoom));
            initialTouchDist = dist;
        }
    }
}, { passive: false });

window.addEventListener('touchend', (e) => {
    if (e.touches.length < 2) {
        initialTouchDist = null; // Reseta as variáveis ao tirar os dedos da tela
    }
});

// ==========================================
// DATA POPULATION
// ==========================================
const stars = [];
for (let i = 0; i < CONFIG.STAR_COUNT; i++) {
    stars.push({
        x: (Math.random() - 0.5) * 6000,
        y: (Math.random() - 0.5) * 6000,
        radius: Math.random() * 1.5,
        depth: Math.random() * 6 + 1,
        alpha: Math.random(),
        twinkle: Math.random() * Math.PI * 2
    });
}

const nebulas = [];
for (let i = 0; i < CONFIG.NEBULA_COUNT; i++) {
    nebulas.push({
        x: (Math.random() - 0.5) * 3500,
        y: (Math.random() - 0.5) * 3500,
        radius: 250 + Math.random() * 400,
        color: CONFIG.COLORS.nebulas[Math.floor(Math.random() * CONFIG.COLORS.nebulas.length)],
        speed: (Math.random() * 0.1) + 0.02,
        angle: Math.random() * Math.PI * 2
    });
}

const particles = [];
for (let i = 0; i < CONFIG.PARTICLE_COUNT; i++) {
    particles.push({
        x: (Math.random() - 0.5) * 4000,
        y: (Math.random() - 0.5) * 4000,
        size: Math.random() * 1.8,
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
    if (meteors.length > 3) return; 
    meteors.push({
        x: Math.random() * canvas.width,
        y: -50,
        size: Math.random() * 2 + 1,
        speedX: -10 - Math.random()*6,
        speedY: 6 + Math.random()*5,
        alpha: 1,
        length: isMobile ? 100 : 180
    });
}

setInterval(() => {
    if(Math.random() > 0.60){
        spawnMeteor();
    }
}, isMobile ? 5000 : 3500);

const coreParticles = [];
const coreCount = isMobile ? 60 : 160; 
for(let i = 0; i < coreCount; i++){
    coreParticles.push({
        angle: Math.random() * Math.PI * 2,
        distance: Math.random() * 220,
        speed: 0.002 + Math.random() * 0.006,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random()
    });
}

// =====================
// CARD PREMIUM (Responsivo)
// =====================
const card = document.createElement("div");
card.style.position = "fixed";
card.style.width = "calc(100% - 40px)"; 
card.style.maxWidth = "320px";
card.style.padding = "20px";
card.style.borderRadius = "24px";
card.style.backdropFilter = "blur(20px)";
card.style.webkitBackdropFilter = "blur(20px)";
card.style.background = "rgba(15,15,28,0.75)";
card.style.border = "1px solid rgba(255,255,255,0.12)";
card.style.boxShadow = "0 20px 50px rgba(0,0,0,0.5)";
card.style.color = "#fff";
card.style.zIndex = "999";
card.style.opacity = "0";
card.style.pointerEvents = "none";
card.style.transition = "all .4s cubic-bezier(.2,.8,.2,1)";
card.style.transform = "translateY(20px) scale(.95)";
document.body.appendChild(card);

let cardTimeout;

function openHeroCard(hero, x, y){
    clearTimeout(cardTimeout);
    card.innerHTML = `
    <div style="display:flex; align-items:center; gap:15px;">
        <img src="${hero.image}" style="width:60px; height:60px; border-radius:50%; object-fit:cover; border:2px solid ${hero.color};">
        <div style="flex:1;">
            <h2 style="margin:0; font-size:16px; font-weight:700;">${hero.name}</h2>
            <p style="opacity:.8; margin-top:4px; line-height:1.4; font-size:13px;">${hero.text}</p>
        </div>
    </div>
    `;

    let posX = isMobile ? (window.innerWidth - card.offsetWidth) / 2 : Math.min(x, window.innerWidth - (card.offsetWidth || 340));
    let posY = isMobile ? window.innerHeight - 160 : Math.min(y, window.innerHeight - 180);

    if(!isMobile) {
        if(posX < 15) posX = 15;
        if(posY < 15) posY = 15;
        card.style.left = posX + "px";
        card.style.top = posY + "px";
    } else {
        card.style.left = "20px";
        card.style.bottom = "30px";
        card.style.top = "auto";
    }

    card.style.opacity = "1";
    card.style.transform = "translateY(0) scale(1)";

    cardTimeout = setTimeout(()=>{
        card.style.opacity="0";
        card.style.transform = "translateY(20px) scale(.95)";
    }, 5000);
}

// ==========================================
// RENDER FUNCTIONS
// ==========================================
function drawSpaceBackground() {
    ctx.fillStyle = CONFIG.COLORS.spaceGrad[2]; 
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if(!isMobile) {
        const gradient = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, 0, canvas.width / 2, canvas.height / 2, canvas.width);
        gradient.addColorStop(0, CONFIG.COLORS.spaceGrad[0]);
        gradient.addColorStop(0.4, CONFIG.COLORS.spaceGrad[1]);
        gradient.addColorStop(1, CONFIG.COLORS.spaceGrad[2]);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
}

function drawNebulas() {
    nebulas.forEach(n => {
        n.angle += n.speed * 0.001;
        const x = canvas.width / 2 + n.x * camera.zoom + Math.cos(n.angle) * 30;
        const y = canvas.height / 2 + n.y * camera.zoom + Math.sin(n.angle) * 30;

        const grad = ctx.createRadialGradient(x, y, 0, x, y, n.radius * camera.zoom);
        grad.addColorStop(0, `rgba(${n.color},0.12)`);
        grad.addColorStop(0.5, `rgba(${n.color},0.04)`);
        grad.addColorStop(1, `rgba(${n.color},0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, n.radius * camera.zoom, 0, Math.PI * 2);
        ctx.fill();
    });
}

function drawStars(time) {
    if (!isMobile) {
        ctx.shadowColor = 'rgba(255,255,255,.8)';
    }

    stars.forEach(star => {
        const parallax = 1 / star.depth;
        const x = canvas.width / 2 + star.x * parallax * camera.zoom;
        const y = canvas.height / 2 + star.y * parallax * camera.zoom;

        if (x < 0 || x > canvas.width || y < 0 || y > canvas.height) return;

        const twinkle = Math.sin(time * 0.001 + star.twinkle) * 0.5 + 0.5;

        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${0.2 + twinkle * 0.8})`;
        if (!isMobile) ctx.shadowBlur = 6 + twinkle * 6; 
        ctx.arc(x, y, star.radius * (camera.zoom * 0.2 + 1), 0, Math.PI * 2);
        ctx.fill();
    });
    if (!isMobile) ctx.shadowBlur = 0;
}

function drawParticles() {
    ctx.fillStyle = 'rgba(255,215,140,0.35)';
    particles.forEach(p => {
        p.y += p.speed;
        if (p.y > 2500) p.y = -2500;

        const x = canvas.width / 2 + p.x * camera.zoom;
        const y = canvas.height / 2 + p.y * camera.zoom;

        if (x < 0 || x > canvas.width || y < 0 || y > canvas.height) return;

        ctx.beginPath();
        ctx.arc(x, y, p.size * camera.zoom, 0, Math.PI * 2);
        ctx.fill();
    });
}

function drawCenter(time) {
    const pulse = 1 + Math.sin(time * 0.002) * 0.06;
    const x = canvas.width / 2;
    const y = canvas.height / 2;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    const glow = ctx.createRadialGradient(x, y, 0, x, y, 240 * camera.zoom * scaleFactor);
    glow.addColorStop(0, 'rgba(255,215,130,.35)');
    glow.addColorStop(1, 'rgba(255,215,130,0)');

    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, 240 * pulse * camera.zoom * scaleFactor, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

function drawHeroPlanets(time){
    heroPlanets.forEach(hero=>{
        hero.angle += hero.speed;

        const px = canvas.width/2 + Math.cos(hero.angle) * hero.orbit * camera.zoom * scaleFactor;
        const py = canvas.height/2 + Math.sin(hero.angle) * hero.orbit * 0.55 * camera.zoom * scaleFactor;

        hero.screenX = px;
        hero.screenY = py;

        const radius = hero.radius * camera.zoom * scaleFactor;

        ctx.beginPath();
        ctx.strokeStyle = "rgba(255,255,255,.04)";
        ctx.lineWidth = 1;
        ctx.ellipse(canvas.width/2, canvas.height/2, hero.orbit * camera.zoom * scaleFactor, hero.orbit * 0.55 * camera.zoom * scaleFactor, 0, 0, Math.PI*2);
        ctx.stroke();

        ctx.save();
        const glow = ctx.createRadialGradient(px, py, 0, px, py, radius * 2.2);
        glow.addColorStop(0, hero.color + "66");
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(px, py, radius * 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.clip();

        ctx.fillStyle = "#0a0a14";
        ctx.fill();

        if(hero.img.complete && hero.img.naturalWidth !== 0){
            ctx.drawImage(hero.img, px - radius, py - radius, radius * 2, radius * 2);
        }
        ctx.restore();

        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.clip();
        
        const sphereShadow = ctx.createRadialGradient(px - radius * .2, py - radius * .25, radius * .1, px, py, radius);
        sphereShadow.addColorStop(0, "rgba(255,255,255,.1)");
        sphereShadow.addColorStop(.6, "transparent");
        sphereShadow.addColorStop(1, "rgba(0,0,0,.8)");

        ctx.fillStyle = sphereShadow;
        ctx.fillRect(px - radius, py - radius, radius * 2, radius * 2);
        ctx.restore();

        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.strokeStyle = hero.color;
        ctx.lineWidth = isMobile ? 1.5 : 2;
        if (!isMobile) {
            ctx.shadowBlur = 20;
            ctx.shadowColor = hero.color;
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
    });
}

function drawMeteors() {
    meteors.forEach((m, index) => {
        m.x += m.speedX;
        m.y += m.speedY;
        m.alpha -= 0.004;

        if (m.alpha <= 0 || m.x < -200) {
            meteors.splice(index, 1);
            return;
        }

        const gradient = ctx.createLinearGradient(m.x, m.y, m.x + m.length, m.y - m.length);
        gradient.addColorStop(0, `rgba(255,255,255,${m.alpha})`);
        gradient.addColorStop(1, 'rgba(255,255,255,0)');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = m.size;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x + m.length, m.y - m.length);
        ctx.stroke();
    });
}

function drawLensFlare(time) {
    if (isMobile) return; 
    const x = canvas.width / 2;
    const y = canvas.height / 2;

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const pulse = 1 + Math.sin(time * 0.0015) * 0.06;

    ctx.beginPath();
    const flare = ctx.createRadialGradient(x, y, 0, x, y, 320 * pulse * scaleFactor);
    flare.addColorStop(0, 'rgba(255,215,130,.15)');
    flare.addColorStop(0.5, 'rgba(255,180,90,.05)');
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

    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 200 * scaleFactor);
    glow.addColorStop(0, 'rgba(255,210,120,.2)');
    glow.addColorStop(1, 'transparent');

    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, 200 * pulse * scaleFactor, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255,215,140,0.5)';
    coreParticles.forEach(p => {
        p.angle += p.speed;
        const px = cx + Math.cos(p.angle) * p.distance * scaleFactor;
        const py = cy + Math.sin(p.angle) * p.distance * 0.65 * scaleFactor;

        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if (!isMobile) {
        ctx.shadowBlur = 25;
        ctx.shadowColor = "rgba(255,215,140,.8)";
    }
    
    ctx.fillStyle = "#f6d98d";
    
    let fontSizeTitle = Math.max(28, 60 * scaleFactor);
    let fontSizeSub = Math.max(13, 20 * scaleFactor);

    ctx.font = `700 ${fontSizeTitle}px serif`;
    ctx.fillText("✨ Gleyciane ✨", cx, cy - 8);

    if (!isMobile) ctx.shadowBlur = 10;
    ctx.font = `300 ${fontSizeSub}px sans-serif`;
    ctx.fillStyle = "rgba(255,255,255,.75)";
    ctx.fillText("O centro do meu universo", cx, cy + (fontSizeTitle * 0.7));
    ctx.restore();
}

// INTERACTIVE EVENTS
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
    // Se for toque de 1 dedo, checa clique no planeta
    if (e.touches.length === 1) {
        const touch = e.touches[0];
        handleInteraction(touch.clientX, touch.clientY);
    }
});

// ==========================================
// ANIMATION ENGINE LOOP
// ==========================================
function animate(time) {
    camera.zoom += (camera.targetZoom - camera.zoom) * camera.smoothness;

    drawSpaceBackground();
    drawNebulas();
    drawStars(time);
    drawParticles();
    drawCenter(time);
    drawHeroPlanets(time);
    drawMeteors();
    drawLensFlare(time);
    drawGleycianeCore(time);

    requestAnimationFrame(animate);
}

animate(0);
