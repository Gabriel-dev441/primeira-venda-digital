"use strict";

document.addEventListener("DOMContentLoaded", () => {
    // Seleciona todos os elementos que devem animar
    const elementsToAnimate = document.querySelectorAll('.fade-in-element');

    // Configurações do observador
    const observerOptions = {
        root: null, // usa a janela de visualização do navegador (viewport)
        rootMargin: "0px",
        threshold: 0.15 // O elemento ativa quando 15% dele aparece na tela
    };

    // Cria o observador
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Se o elemento estiver visível na tela
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Opcional: remove o observador do elemento para a animação rodar apenas uma vez
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Diz ao observador para monitorar cada uma das seções
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
});