"use strict";

// 1. Define o tempo inicial: 15 minutos (em milissegundos)
const timeInMinutes = 15;
const currentTime = Date.parse(new Date()) + timeInMinutes * 60 * 1000;

// 2. Declaração da função do cronômetro
function startCountdown(id, endtime) {
  const clock = document.getElementById(id);
  
  // Proteção: Caso o elemento não exista na página, não quebra o script
  if (!clock) return; 

  function updateClock() {
    const t = endtime - Date.parse(new Date());
    const minutes = Math.floor((t / 1000 / 60) % 60);
    const seconds = Math.floor((t / 1000) % 60);

    // Formata para ter sempre dois dígitos (ex: 05 em vez de 5)
    clock.textContent = 
      (minutes < 10 ? '0' + minutes : minutes) + ':' + 
      (seconds < 10 ? '0' + seconds : seconds);

    // Quando o tempo acabar
    if (t <= 0) { 
      clearInterval(timeinterval); 
      clock.textContent = "00:00";
      
      // Opcional: O que acontece quando o tempo zera? 
      // Você pode mudar o texto da faixa inteira se quiser:
      // document.querySelector('.faixa-urgencia span').innerHTML = "🔥 As inscrições com bônus foram encerradas!";
    }
  }

  updateClock();
  const timeinterval = setInterval(updateClock, 1000);
}

// 3. ATIVAÇÃO AUTOMÁTICA (O gatilho que faltava)
// Garante que o contador comece assim que o HTML da página estiver pronto
document.addEventListener("DOMContentLoaded", function() {
    startCountdown('contador', currentTime);
});