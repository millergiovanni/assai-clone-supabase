// script.js
document.addEventListener('DOMContentLoaded', () => {
    window.uiModule.loadAndRenderCategorias();
    window.uiModule.loadAndRenderProdutos();
    window.cartModule.init();

    if (!localStorage.getItem('assaiClone_lgpd')) {
        setTimeout(() => {
            document.getElementById('cookieBanner').classList.remove('translate-y-full');
        }, 1000);
    }

    setInterval(() => window.uiModule.nextSlide(), 5000);
});
