⏱️ Pomodoro Timer

Um temporizador no estilo Pomodoro, criado com HTML, CSS e JavaScript puro, para ajudar na produtividade através de ciclos de foco e pausa controlados.

🚀 Sobre o Projeto

O Pomodoro é um método de produtividade que divide o tempo em blocos de 25 minutos de foco seguidos por 5 minutos de descanso.
Este projeto coloca essa ideia em prática com uma interface simples e uma lógica de contagem regressiva feita em JavaScript.

O objetivo principal foi praticar lógica de temporização, manipulação de eventos e atualização dinâmica da interface.

⚙️ Tecnologias Utilizadas

HTML5 → estrutura da aplicação

CSS3 → layout e estilo do timer

JavaScript (ES6) → lógica de contagem e controle de estado

💡 Lógica por Trás

Início da contagem

Ao clicar em “Iniciar”, o script ativa um setInterval() que diminui os segundos a cada 1000ms (1s).

A interface é atualizada em tempo real mostrando minutos e segundos.

Controle de modo (Foco / Descanso)

Uma variável booleana (modoFoco) define se o usuário está no ciclo de foco ou intervalo.

Quando o tempo acaba, a função alterna entre os dois modos e atualiza o texto e cores da tela.

Pausar e resetar

O botão “Pausar” limpa o intervalo com clearInterval().

O botão “Resetar” retorna o tempo ao valor inicial do modo atual.

Atualização do título e interface

O título e as cores mudam conforme o modo, reforçando visualmente se é hora de focar ou relaxar.

🧠 Aprendizados

Manipular o DOM e alterar elementos em tempo real.

Entender o funcionamento do setInterval() e clearInterval().

Trabalhar com condições e alternância de estados.

Organizar o raciocínio lógico de forma sequencial e controlada (foco → pausa → foco).
