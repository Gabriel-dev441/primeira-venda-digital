"use strict";

// Listas de dados para gerar as notificações falsas (mas realistas!)
const nomesNofificacao = ["João S.", "Maria V.", "Carlos M.", "Ana Paula R.", "Lucas G.", "Beatriz F.", "Pedro H.", "Juliana C.", "Marcos A.", "Fernanda M.", "Rodrigo T.", "Camila B."];
const cidadesNotificacao = ["São Paulo", "Rio de Janeiro", "Belo Horizonte", "Curitiba", "Salvador", "Porto Alegre", "Brasília", "Fortaleza", "Recife", "Goiânia", "Manaus", "Campinas"];

// Função para gerar um número aleatório entre um mínimo e um máximo
function numeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Função principal que cria e mostra a notificação
function criarNotificacaoVenda() {
    // Se já existir uma notificação antiga na tela, remove ela antes de criar outra
    const notificacaoAntiga = document.querySelector('.notificacao-venda');
    if (notificacaoAntiga) {
        notificacaoAntiga.remove();
    }

    // Escolhe dados aleatórios das listas
    const nome = nomesNofificacao[Math.floor(Math.random() * nomesNofificacao.length)];
    const cidade = cidadesNotificacao[Math.floor(Math.random() * cidadesNotificacao.length)];
    const minutos = numeroAleatorio(1, 14);

    // 🛡️ CRIAÇÃO SEGURA DA ESTRUTURA HTML (Sem innerHTML)
    const container = document.createElement('div');
    container.className = 'notificacao-venda';

    // 1. Cria o ícone de check
    const icone = document.createElement('div');
    icone.className = 'notificacao-icone';
    icone.textContent = '✓';

    // 2. Cria o container do texto
    const textoContainer = document.createElement('div');
    textoContainer.className = 'notificacao-texto';

    // 3. Cria o parágrafo principal e destaca o nome em negrito
    const paragrafo = document.createElement('p');
    const nomeNegrito = document.createElement('strong');
    nomeNegrito.textContent = nome; // Inserção segura como texto puro

    paragrafo.appendChild(nomeNegrito);
    paragrafo.append(` (${cidade}) acabou de comprar o Guia!`); // Inserção segura da cidade

    // 4. Cria a linha do tempo da notificação
    const tempo = document.createElement('span');
    tempo.className = 'notificacao-tempo';
    tempo.textContent = `há ${minutos} minutos atrás`; // Inserção segura do tempo

    // 5. Junta todas as peças respeitando o seu layout original
    textoContainer.appendChild(paragrafo);
    textoContainer.appendChild(tempo);
    container.appendChild(icone);
    container.appendChild(textoContainer);

    // Adiciona o elemento criado no final do <body>
    document.body.appendChild(container);

    // Pequeno delay para a animação do CSS funcionar perfeitamente
    setTimeout(() => {
        container.classList.add('mostrar');
    }, 100);

    // Faz a notificação SUMIR da tela após 6 segundos
    setTimeout(() => {
        container.classList.remove('mostrar');
    }, 6000);
}

// --- CONTROLE DE EXIBIÇÃO (Loop Infinito) ---
document.addEventListener('DOMContentLoaded', () => {
    // Dispara a primeira notificação após 4 segundos que o usuário entrou na página
    setTimeout(() => {
        criarNotificacaoVenda();
        
        // Configura para que novas notificações apareçam a cada 12 a 20 segundos (tempo dinâmico)
        setInterval(() => {
            criarNotificacaoVenda();
        }, numeroAleatorio(12000, 20000)); // Tempo em milissegundos

    }, 4000);
});