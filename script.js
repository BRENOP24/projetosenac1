// Aguarda o DOM estar completamente carregado
document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       MENU HAMBÚRGUER (MOBILE)
       ========================================================================== */
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            // Alterna a classe ativa para o botão e para o menu de links
            mobileMenuBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Fecha o menu móvel ao clicar em qualquer link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* ==========================================================================
       ANIMAÇÃO AO ROLAR A PÁGINA (SCROLL REVEAL EFFECT)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const checkScroll = () => {
        // Define o ponto na tela onde a animação deve disparar (85% da altura visível)
        const triggerBottom = (window.innerHeight / 5) * 4;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            // Se o topo do elemento estiver acima do gatilho, adiciona a classe que anima
            if (elementTop < triggerBottom) {
                element.classList.add('active');
            }
        });
    };

    // Executa uma vez no carregamento para os elementos iniciais da tela
    checkScroll();

    // Vincula a função ao evento de scroll da janela
    window.addEventListener('scroll', checkScroll);
});