function alterarStatus(numero) {

    let jogo = document.getElementById(`game-${numero}`);
    let botao = jogo.querySelector('.dashboard__item__button');
    let imagem = jogo.querySelector('.dashboard__item__img');
    let nomeJogo = jogo.querySelector('.dashboard__item__name');

    alert(nomeJogo.textContent);

    if (imagem.classList.contains('dashboard__item__img--rented')) {

        let respostaDevolucao = confirm('Você tem certeza que quer devolver esse jogo agora?');

        if (respostaDevolucao) {
            imagem.classList.remove('dashboard__item__img--rented');
            botao.classList.remove('dashboard__item__button--return');
            botao.textContent = 'Alugar';
            alert('Jogo devolvido com sucesso!');
        } else {
            alert('Devolução cancelada!');
        }

        } else {

        let respostaAluguel = confirm('Você tem certeza que quer alugar esse jogo agora?');

        if (respostaAluguel) {
            imagem.classList.add('dashboard__item__img--rented');
            botao.classList.add('dashboard__item__button--return');
            botao.textContent = 'Devolver';
            alert('Jogo alugado com sucesso!');
        } else {
            alert('Aluguel cancelado!');
        }

            jogosAlugados();
            jogosDisponiveis();

    }
}

function jogosAlugados() {
    let alugados = document.querySelectorAll('.dashboard__item__img--rented');
    console.log(`Jogos alugados: ${alugados.length}`);
}

function jogosDisponiveis() {
    let todos = document.querySelectorAll('.dashboard__item__img');
    let alugados = document.querySelectorAll('.dashboard__item__img--rented');
    let disponiveis = todos.length - alugados.length;
    console.log(`Jogos disponíveis para aluguel: ${disponiveis}`);
}

