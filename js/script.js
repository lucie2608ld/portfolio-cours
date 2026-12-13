// main.js - Séance 10 : interactivité (menu mobile et mode sombre)
// Chargé avec l'attribut defer dans le <head> : le DOM est prêt à l'exécution.

document.addEventListener('DOMContentLoaded', () => {
    // Menu mobile : ouvrir / fermer
    const menuBtn = document.getElementById('menu-btn');
    const mainNav = document.getElementById('main-nav');

    if (menuBtn && mainNav) {
        menuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('open');
        });
    }

    // Mode sombre / clair
    const themeBtn = document.getElementById('theme-btn');

    if (themeBtn) {
        // On retient le choix de l'utilisateur
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark');
        }

        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark');
            const isDark = document.body.classList.contains('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }
});
