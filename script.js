const heartContainer = document.getElementById('heart');
const totalWords = 180; // Quantidade de frases para moldar o coração

// Função matemática para calcular a posição X e Y em formato de coração
function getHeartPosition(t) {
    // Equação paramétrica do coração
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
    
    // Multiplicadores para aumentar o tamanho do coração na tela
    return {
        x: x * 12, 
        y: -y * 12 // Negativo para o coração não ficar de cabeça para baixo
    };
}

// Gera os textos dinamicamente espalhados no formato do coração
for (let i = 0; i < totalWords; i++) {
    const span = document.createElement('span');
    span.className = 'love_word';
    span.innerText = 'i love you';
    
    // Calcula o ângulo para cada partícula/texto
    const t = (i / totalWords) * 2 * Math.PI;
    const pos = getHeartPosition(t);
    
    // Passa o index index '--i' para o CSS calcular o delay da onda
    span.style.setProperty('--i', i);
    
    // Posiciona cada "i love you" no seu lugar do formato
    span.style.left = `calc(50% + ${pos.x}px)`;
    span.style.top = `calc(50% + ${pos.y}px)`;
    
    heartContainer.appendChild(span);
}