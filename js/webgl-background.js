// ===================================
// WEBGL 3D BACKGROUND ANIMATION
// Premium Crystalline Wave Effect
// ===================================

class WebGLBackground {
    constructor() {
        this.container = null;
        this.canvas = null;
        this.ctx = null;
        this.particles = [];
        this.connections = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.animationId = null;
        this.time = 0;
        
        // Configuration
        this.config = {
            particleCount: 120,
            connectionDistance: 150,
            particleSize: 2,
            speed: 0.0005,
            waveAmplitude: 50,
            waveFrequency: 0.02,
            colorPrimary: '#FFC700',
            colorSecondary: '#F59E0B',
            colorAccent: '#FBBF24',
            backgroundColor: '#000000'
        };
        
        this.init();
    }
    
    init() {
        // Create container
        this.container = document.createElement('div');
        this.container.id = 'webgl-bg';
        this.container.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            z-index: -1;
            pointer-events: none;
            background: linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #050505 100%);
        `;
        
        // Create canvas
        this.canvas = document.createElement('canvas');
        this.canvas.style.cssText = `
            width: 100%;
            height: 100%;
            display: block;
        `;
        
        this.container.appendChild(this.canvas);
        document.body.insertBefore(this.container, document.body.firstChild);
        
        this.ctx = this.canvas.getContext('2d');
        
        this.resize();
        this.createParticles();
        this.bindEvents();
        this.animate();
    }
    
    resize() {
        const dpr = window.devicePixelRatio || 1;
        this.canvas.width = window.innerWidth * dpr;
        this.canvas.height = window.innerHeight * dpr;
        this.ctx.scale(dpr, dpr);
    }
    
    createParticles() {
        this.particles = [];
        const cols = Math.ceil(Math.sqrt(this.config.particleCount * (window.innerWidth / window.innerHeight)));
        const rows = Math.ceil(this.config.particleCount / cols);
        const spacingX = window.innerWidth / cols;
        const spacingY = window.innerHeight / rows;
        
        for (let i = 0; i < this.config.particleCount; i++) {
            const col = i % cols;
            const row = Math.floor(i / cols);
            
            this.particles.push({
                x: col * spacingX + spacingX / 2 + (Math.random() - 0.5) * spacingX * 0.5,
                y: row * spacingY + spacingY / 2 + (Math.random() - 0.5) * spacingY * 0.5,
                baseX: col * spacingX + spacingX / 2,
                baseY: row * spacingY + spacingY / 2,
                z: Math.random() * 100,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.3,
                phase: Math.random() * Math.PI * 2
            });
        }
    }
    
    bindEvents() {
        window.addEventListener('resize', () => {
            this.resize();
            this.createParticles();
        });
        
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
        
        document.addEventListener('touchmove', (e) => {
            if (e.touches.length > 0) {
                this.mouseX = e.touches[0].clientX;
                this.mouseY = e.touches[0].clientY;
            }
        });
    }
    
    animate() {
        this.time += this.config.speed;
        this.ctx.fillStyle = this.config.backgroundColor;
        this.ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
        
        // Add subtle gradient overlay
        const gradient = this.ctx.createRadialGradient(
            window.innerWidth / 2, window.innerHeight / 2, 0,
            window.innerWidth / 2, window.innerHeight / 2, window.innerWidth * 0.7
        );
        gradient.addColorStop(0, 'rgba(255, 199, 0, 0.03)');
        gradient.addColorStop(0.5, 'rgba(245, 158, 11, 0.02)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
        
        // Update and draw particles
        this.updateParticles();
        this.drawConnections();
        this.drawParticles();
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
    
    updateParticles() {
        for (let particle of this.particles) {
            // Wave motion
            const waveX = Math.sin(this.time * 50 + particle.baseY * this.config.waveFrequency + particle.phase) * this.config.waveAmplitude * 0.3;
            const waveY = Math.cos(this.time * 30 + particle.baseX * this.config.waveFrequency + particle.phase) * this.config.waveAmplitude * 0.2;
            
            // Mouse interaction
            const dx = this.mouseX - particle.x;
            const dy = this.mouseY - particle.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const maxDist = 200;
            
            if (dist < maxDist) {
                const force = (1 - dist / maxDist) * 30;
                particle.x -= (dx / dist) * force * 0.02;
                particle.y -= (dy / dist) * force * 0.02;
            }
            
            // Return to base position with wave
            particle.x += (particle.baseX + waveX - particle.x) * 0.03;
            particle.y += (particle.baseY + waveY - particle.y) * 0.03;
            
            // Update z for depth effect
            particle.z = 50 + Math.sin(this.time * 20 + particle.phase) * 30;
            
            // Update opacity based on z
            particle.opacity = 0.3 + (particle.z / 100) * 0.5;
        }
    }
    
    drawConnections() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const p1 = this.particles[i];
                const p2 = this.particles[j];
                
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < this.config.connectionDistance) {
                    const opacity = (1 - dist / this.config.connectionDistance) * 0.3;
                    const avgZ = (p1.z + p2.z) / 200;
                    
                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    
                    // Golden gradient for connections
                    const gradient = this.ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
                    gradient.addColorStop(0, `rgba(255, 199, 0, ${opacity * avgZ})`);
                    gradient.addColorStop(0.5, `rgba(251, 191, 36, ${opacity * avgZ * 0.8})`);
                    gradient.addColorStop(1, `rgba(245, 158, 11, ${opacity * avgZ})`);
                    
                    this.ctx.strokeStyle = gradient;
                    this.ctx.lineWidth = 0.5 + avgZ;
                    this.ctx.stroke();
                }
            }
        }
    }
    
    drawParticles() {
        for (let particle of this.particles) {
            const scale = 0.5 + (particle.z / 100) * 0.5;
            const size = particle.size * scale;
            
            // Outer glow
            const glowGradient = this.ctx.createRadialGradient(
                particle.x, particle.y, 0,
                particle.x, particle.y, size * 4
            );
            glowGradient.addColorStop(0, `rgba(255, 199, 0, ${particle.opacity * 0.3})`);
            glowGradient.addColorStop(0.5, `rgba(251, 191, 36, ${particle.opacity * 0.1})`);
            glowGradient.addColorStop(1, 'rgba(255, 199, 0, 0)');
            
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, size * 4, 0, Math.PI * 2);
            this.ctx.fillStyle = glowGradient;
            this.ctx.fill();
            
            // Core particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 215, 0, ${particle.opacity})`;
            this.ctx.fill();
            
            // Bright center
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, size * 0.5, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity * 0.8})`;
            this.ctx.fill();
        }
    }
    
    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        if (this.container && this.container.parentNode) {
            this.container.parentNode.removeChild(this.container);
        }
    }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize on pages with hero section or as main background
    if (document.querySelector('.hero') || document.body.classList.contains('with-webgl-bg')) {
        window.webglBackground = new WebGLBackground();
    }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WebGLBackground;
}
