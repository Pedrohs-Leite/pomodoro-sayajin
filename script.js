const minuto = document.getElementById('minutes');
const segundo = document.getElementById('seconds');
const titulo = document.querySelector('h1');


let interval;
let Tminu = 25;
let Tseg = 0;

// atualiza o display , textContent converte para string e padStart adiciona 0 a esquerda se tiver menos de 2 digitos
const atualizarDisplay = () => {
    minuto.textContent = String(Tminu).padStart(2, '0');
    segundo.textContent = String(Tseg).padStart(2, '0');
}

let modoFoco = true; // começa no modo foco

const iniciarContagem = () => {
  // muda o título conforme o modo atual
    titulo.textContent = modoFoco ? 'Treinamento!' : 'Intervalo!';

    interval = setInterval(() => {
        if (Tseg === 0 && Tminu === 0) {
            clearInterval(interval);

            if (modoFoco) {
            // terminou o foco → começa o descanso
                modoFoco = false;
                Tminu = 10;
                Tseg = 0;
                atualizarDisplay();
                iniciarContagem();
                return;
            } else {
            // terminou o descanso → volta pro foco
                modoFoco = true;
                Tminu = 25;
                Tseg = 0;
                atualizarDisplay();
                iniciarContagem();
            }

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

const pausarContagem = () => { // função para pausar a contagem
    titulo.textContent = 'Pausado';
    clearInterval(interval);
}

const resetarContagem = () => { // função para resetar a contagem
    clearInterval(interval);
    Tminu = 25;
    Tseg = 0;
    atualizarDisplay();
    titulo.textContent = 'Resetado';
}


const iniciar = document.getElementById('start').addEventListener('click', iniciarContagem);
const pausar = document.getElementById('pause').addEventListener('click', pausarContagem);
const resetar = document.getElementById('reset').addEventListener('click', resetarContagem);

