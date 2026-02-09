// Global Değişkenler
let currentSceneIndex = 1;
const totalScenes = 20;
const correctPassword = "❣️";

// Sahne Geçiş Fonksiyonu
function nextScene() {
    const currentScene = document.getElementById(`scene-${currentSceneIndex}`);
    
    // Mevcut sahneyi kapat (animasyonlu)
    currentScene.classList.add('exit');
    
    setTimeout(() => {
        currentScene.classList.remove('active', 'exit');
        currentScene.style.display = 'none';
        
        // Sıradaki sahneye geç
        currentSceneIndex++;
        
        if (currentSceneIndex > totalScenes) {
            currentSceneIndex = 1; // Başa dön ya da bitir
        }
        
        const nextSceneEl = document.getElementById(`scene-${currentSceneIndex}`);
        nextSceneEl.style.display = 'flex';
        
        // DOM render için ufak gecikme
        setTimeout(() => {
            nextSceneEl.classList.add('active');
            initSceneLogic(currentSceneIndex);
        }, 50);
        
    }, 750); // CSS transition süresi ile eşleşmeli
}

// Sahneye Özel Mantıklar
function initSceneLogic(index) {
    switch(index) {
        case 2:
            initHeartCanvas();
            break;
        case 3:
            startTypingEffect();
            break;
        case 4:
            initTouchEffects();
            break;
        case 5:
            createStars();
            break;
        case 8:
            initCandle();
            break;
        case 15:
            startLoadingBar();
            break;
        case 16:
            initBalloons(); // Balon fonksiyonu çağrılıyor
            break;
        case 20:
            createFireworks();
            break;
    }
}

/* --- SAHNE 1: GİRİŞ --- */
const loginBtn = document.getElementById('login-btn');
if(loginBtn) {
    loginBtn.addEventListener('click', () => {
        const input = document.getElementById('password-input').value.trim();
        if (input === correctPassword) {
            nextScene();
        } else {
            const error = document.getElementById('error-msg');
            error.classList.remove('hidden');
            const passInput = document.getElementById('password-input');
            passInput.classList.add('shake');
            setTimeout(() => passInput.classList.remove('shake'), 500);
        }
    });
}

/* --- SAHNE 2: CANVAS HEART --- */
function initHeartCanvas() {
    const canvas = document.getElementById('heart-canvas');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    
    function Particle(x, y) {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.destX = x;
        this.destY = y;
        this.r = Math.random() * 3 + 1;
        this.vx = (Math.random() - 0.5) * 20;
        this.vy = (Math.random() - 0.5) * 20;
        this.accX = 0;
        this.accY = 0;
        this.friction = Math.random() * 0.05 + 0.94;
        this.color = `rgba(255, ${Math.floor(Math.random() * 100)}, 100, ${Math.random()})`;
    }

    Particle.prototype.update = function() {
        this.accX = (this.destX - this.x) / 100;
        this.accY = (this.destY - this.y) / 100;
        this.vx += this.accX;
        this.vy += this.accY;
        this.vx *= this.friction;
        this.vy *= this.friction;
        this.x += this.vx;
        this.y += this.vy;
        
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fill();
    }

    for (let i = 0; i < Math.PI * 2; i += 0.1) {
        let x = 16 * Math.pow(Math.sin(i), 3);
        let y = -(13 * Math.cos(i) - 5 * Math.cos(2 * i) - 2 * Math.cos(3 * i) - Math.cos(4 * i));
        let scale = Math.min(canvas.width, canvas.height) / 40;
        let px = x * scale + canvas.width / 2;
        let py = y * scale + canvas.height / 2;
        
        particles.push(new Particle(px, py));
        particles.push(new Particle(px, py));
    }

    function animate() {
        if(currentSceneIndex !== 2) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => p.update());
        requestAnimationFrame(animate);
    }
    animate();
}

/* --- SAHNE 3: YAZI EFEKTİ --- */
function startTypingEffect() {
    const texts = document.querySelectorAll('.typing-text');
    texts.forEach((p, index) => {
        p.style.width = '0';
        setTimeout(() => {
            p.classList.add('typing-anim');
            if(index === texts.length - 1) {
                setTimeout(() => {
                    const btn = document.querySelector('#scene-3 .next-btn');
                    if(btn) {
                        btn.classList.remove('hidden-btn');
                        btn.classList.add('show-btn');
                    }
                }, 3000);
            }
        }, index * 2500);
    });
}

/* --- SAHNE 4: DOKUNMATİK --- */
function initTouchEffects() {
    const area = document.getElementById('touch-area');
    let count = 0;
    
    if(area) {
        area.addEventListener('click', (e) => {
            createMiniHeart(e.clientX, e.clientY, area);
            count++;
            if(count === 5) {
                const btn = document.querySelector('#scene-4 .next-btn');
                if(btn) btn.classList.remove('bottom');
            }
        });
    }
}

function createMiniHeart(x, y, parent) {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.className = 'mini-heart';
    const rect = parent.getBoundingClientRect();
    heart.style.left = (x - rect.left) + 'px';
    heart.style.top = (y - rect.top) + 'px';
    parent.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
}

/* --- SAHNE 5: YILDIZLAR --- */
function createStars() {
    const container = document.querySelector('.stars-container');
    if(!container) return;
    container.innerHTML = '';
    for(let i=0; i<50; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(star);
    }
}

/* --- SAHNE 8: MUM --- */
function initCandle() {
    const flame = document.querySelector('.flame');
    if(flame) {
        flame.addEventListener('click', () => {
            flame.classList.add('off');
            const content = document.querySelector('#scene-8 .content');
            
            const msg = document.createElement('p');
            msg.innerText = "Dileğin kabul olsun ✨";
            msg.style.marginTop = "20px";
            msg.style.animation = "fadeInScene 1s forwards";
            content.appendChild(msg);

            setTimeout(() => {
                const btn = document.createElement('button');
                btn.className = 'next-btn';
                btn.innerText = 'Amin ➝';
                btn.onclick = nextScene;
                content.appendChild(btn);
            }, 1000);
        });
    }
}

/* --- SAHNE 15: LOADING --- */
function startLoadingBar() {
    const bar = document.getElementById('happy-bar');
    const text = document.getElementById('load-text');
    let width = 0;
    
    const interval = setInterval(() => {
        if (width >= 100) {
            clearInterval(interval);
            const btn = document.getElementById('btn-15');
            if(btn) {
                btn.classList.remove('hidden-btn');
                btn.classList.add('show-btn');
            }
        } else {
            width++;
            if(bar) bar.style.width = width + '%';
            if(text) text.innerText = width;
        }
    }, 40);
}

/* --- SAHNE 16: BALON PATLATMA - DÜZELTİLDİ --- */
function initBalloons() {
    const container = document.getElementById('balloons');
    if (!container) return;
    
    container.innerHTML = ''; 
    let popped = 0;
    const colors = ['#ff4d6d', '#ff758f', '#ffb3c1', '#ffd700', '#c9184a'];
    
    // Daha fazla ve rastgele balon
    for(let i=0; i < 15; i++) {
        const b = document.createElement('div');
        b.className = 'balloon';
        
        b.style.left = Math.random() * 85 + '%'; 
        b.style.background = colors[Math.floor(Math.random() * colors.length)];
        b.style.animationDelay = (Math.random() * 4) + 's'; // Farklı zamanlarda çıkış
        b.style.animationDuration = (Math.random() * 2 + 4) + 's';
        
        b.onclick = function() {
            this.style.transform = 'scale(1.8)';
            this.style.opacity = '0';
            this.style.transition = 'all 0.2s ease-out';
            setTimeout(() => this.remove(), 200);
            
            popped++;
            if(popped >= 5) { // 5 tane patlatınca geçiş açılır
                 const btn = document.getElementById('btn-16');
                 if(btn) {
                     btn.classList.remove('hidden-btn');
                     btn.classList.add('show-btn');
                 }
            }
        };
        container.appendChild(b);
    }
}

/* --- SAHNE 20: FİNAL --- */
function createFireworks() {
    console.log("Final Sahnesi - İyi Ki Varsın Nurida");
}
