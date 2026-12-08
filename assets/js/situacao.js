
const aluno = document.querySelector('.cartao-aluno > p.nome');
aluno.textContent = localStorage.getItem('aluno');

const disciplina = document.querySelector('p.disciplina > span.nome');
disciplina.textContent = localStorage.getItem('disciplina');

const media = document.querySelector('h1.media');
media.textContent = localStorage.getItem('media');

const situacao = document.querySelector('div.situacao');
situacao.textContent = localStorage.getItem('situacao');
situacao.style.background = localStorage.getItem('cor');

const percentual = document.querySelector('div.percentual');
percentual.style.background = localStorage.getItem('cor');
percentual.style.width = localStorage.getItem('largura');

function retornar() {
    window.location.href = 'index.html';
}

function imprimir() {
    window.print();
}