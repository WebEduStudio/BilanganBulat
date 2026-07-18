function navigateTo(url) {
    const buttons = document.querySelectorAll('.menu-btn');
    
    buttons.forEach((btn, index) => {
        setTimeout(() => {
            btn.style.animation = 'none';
            btn.style.transition = 'all 0.3s ease';
            btn.style.transform = 'translateX(100px)';
            btn.style.opacity = '0';
        }, index * 100);
    });

    setTimeout(() => {
        window.location.href = url;
    }, buttons.length * 100 + 300);
}

window.addEventListener('pageshow', function(event) {
    const buttons = document.querySelectorAll('.menu-btn');
    buttons.forEach(btn => {
        btn.style.animation = '';
        btn.style.transition = '';
        btn.style.transform = '';
        btn.style.opacity = '';
    });
});
