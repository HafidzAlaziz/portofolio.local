document.addEventListener('DOMContentLoaded', () => {
    // Generate simple particle background
    const bg = document.getElementById('background');
    const numParticles = 40;

    for (let i = 0; i < numParticles; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 4 + 1; // 1px to 5px
        const left = Math.random() * 100; // 0% to 100%
        const duration = Math.random() * 20 + 10; // 10s to 30s
        const delay = Math.random() * 10; // 0s to 10s

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `-${delay}s`;
        
        bg.appendChild(particle);
    }

    // Interactive card tilt effect
    const cards = document.querySelectorAll('.card');
    
    // Only apply 3D effect on desktop devices
    if (window.matchMedia("(min-width: 768px)").matches) {
        cards.forEach(card => {
            const inner = card.querySelector('.card-inner');
            
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                // Calculate rotation (more subtle for premium feel)
                const rotateX = ((y - centerY) / centerY) * -8;
                const rotateY = ((x - centerX) / centerX) * 8;
                
                inner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            });
            
            card.addEventListener('mouseleave', () => {
                inner.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
                inner.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
            });
            
            card.addEventListener('mouseenter', () => {
                inner.style.transition = 'none';
            });
        });
    }
});
