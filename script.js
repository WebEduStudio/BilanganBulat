document.addEventListener('DOMContentLoaded', () => {
    const playBtn = document.getElementById('play-btn');
    const container = document.getElementById('main-container');

    playBtn.addEventListener('click', () => {
        container.style.animation = 'none';
        container.style.transition = 'all 0.4s ease';
        container.style.transform = 'scale(0)';
        container.style.opacity = '0';
        
        setTimeout(() => {
            window.location.href = 'menu.html';
        }, 400); 
    });
});

window.addEventListener('pageshow', function(event) {
    const container = document.getElementById('main-container');
    if (container) {
        container.style.animation = '';
        container.style.transition = '';
        container.style.transform = '';
        container.style.opacity = '';
    }
});
