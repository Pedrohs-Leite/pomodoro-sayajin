const minuto = document.getElementById('minutes');
const segundo = document.getElementById('seconds');
const titulo = document.querySelector('h1');

document.getElementById('start').addEventListener('click', iniciarContagem);
document.getElementById('pause').addEventListener('click', pausarContagem);
document.getElementById('reset').addEventListener('click', resetarContagem);

// Variáveis de controle
let interval;
let Tminu = 25;
let Tseg = 0;

// Atualiza o tempo na tela
const atualizarDisplay = () => {
  minuto.textContent = String(Tminu).padStart(2, '0');
  segundo.textContent = String(Tseg).padStart(2, '0');
};

// Inicia a contagem
const iniciarContagem = () => {
  titulo.textContent = 'Foco total!';

  // evita criar vários intervalos
  clearInterval(interval);

  interval = setInterval(() => {
    if (Tminu === 0 && Tseg === 0) {
      clearInterval(interval);
      titulo.textContent = 'Tempo finalizado!';
      return;
    }

    if (Tseg === 0) {
      Tminu--;
      Tseg = 59;
    } else {
      Tseg--;
    }

    atualizarDisplay();
  }, 1000);
};

// Pausa o tempo
const pausarContagem = () => {
  clearInterval(interval);
};

// Reseta o tempo
const resetarContagem = () => {
  clearInterval(interval);
  Tminu = 25;
  Tseg = 0;
  titulo.textContent = 'Pomodoro Sayajin';
  atualizarDisplay();
};

// Inicializa o display
atualizarDisplay();