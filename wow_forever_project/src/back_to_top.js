(function () {
    const button = document.querySelector('.backToTop');
    if (!button) return;

    function update() {
        button.hidden = window.scrollY < 300;
    }

    button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    window.addEventListener('scroll', update, { passive: true });
    update();
})();
