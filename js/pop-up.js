"use strict";

let popupJaFoiExibido = false;

if (!sessionStorage.getItem('popupExibido')) {

  // --- DESKTOP (Mouse saindo da tela) ---
  document.addEventListener('mouseleave', (e) => {
    if (e.clientY < 0 && !popupJaFoiExibido && !sessionStorage.getItem('popupExibido')) {
      dispararPopupFailsafe();
    }
  });

  // --- MOBILE (Rolagem rápida para cima / Intent de barra de endereço) ---
  let ultimoScroll = 0;
  let tempoUltimoScroll = Date.now();

  window.addEventListener('scroll', () => {
    const scrollAtual = window.pageYOffset || document.documentElement.scrollTop;
    const tempoAtual = Date.now();
    
    // Calcula a velocidade do scroll (pixels por milissegundo)
    const diferencaTempo = tempoAtual - tempoUltimoScroll;
    
    if (diferencaTempo > 0) {
      const velocidade = (ultimoScroll - scrollAtual) / diferencaTempo;

      // Se o usuário scrollar para cima rápido (velocidade > 1.5) e não estiver no topo absoluto
      if (velocidade > 1.5 && scrollAtual > 50) {
        if (!popupJaFoiExibido && !sessionStorage.getItem('popupExibido')) {
          dispararPopupFailsafe();
        }
      }
    }

    ultimoScroll = scrollAtual <= 0 ? 0 : scrollAtual;
    tempoUltimoScroll = tempoAtual;
  }, { passive: true });

  // --- MOBILE ALTERNATIVO (Troca de aba/fechar) ---
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && !popupJaFoiExibido && !sessionStorage.getItem('popupExibido')) {
      dispararPopupFailsafe();
    }
  });
}

// Função que ABRE o modal em HTML
function dispararPopupFailsafe() {
  popupJaFoiExibido = true;
  sessionStorage.setItem('popupExibido', 'true');
  
  const modal = document.getElementById('meuModalSaida');
  if (modal) {
    modal.style.display = 'flex';
  }
}

// --- LÓGICA PARA CONFIGURAR OS BOTÕES DO MODAL ---
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('meuModalSaida');
  const btnFechar = document.getElementById('btnFecharModal');
  const btnModalAcao = document.getElementById('btnModalAcao');

  if (modal) {
    // 1. Fecha no botão (X)
    if (btnFechar) {
      btnFechar.addEventListener('click', () => {
        modal.style.display = 'none';
      });
    }

    // 2. Fecha se o usuário clicar no fundo escuro
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.display = 'none';
      }
    });

    // 3. Fecha ao clicar no botão de ação principal (Quero meu bônus)
    if (btnModalAcao) {
      btnModalAcao.addEventListener('click', () => {
        modal.style.display = 'none';
        // Aqui você pode colocar o redirecionamento ou link se precisar
      });
    }
  }
});