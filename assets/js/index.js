function calcular(evento) {

    evento.preventDefault();

    let form = evento.target;

    let aluno = form.aluno.value;
    let disciplina = form.disciplina.value;
    
    let n1 = Number(form.n1.value);
    let n2 = Number(form.n2.value);
    let n3 = Number(form.n3.value);
    let n4 = Number(form.n4.value);

    let media = (n1 + n2 + n3 + n4) / 4;
    let largura = media * 10 + '%';

    let situacao = '';
    let cor = '';
    
    if (media >=7) {
        situacao = 'Aprovado';
        cor = 'var(--cor-aprovado)';  
    }

    if (media >= 5 && media < 7) {
        situacao = 'Recuperação';
        cor = 'var(--cor-recuperacao)'; 
    }

    if (media < 5) {
        situacao = 'Reprovado';
        cor = 'var(--cor-reprovado)'; 
    }

    localStorage.setItem('aluno', aluno);
    localStorage.setItem('disciplina', disciplina);
    localStorage.setItem('media', media.toFixed(1));
    localStorage.setItem('situacao', situacao);
    localStorage.setItem('largura', largura);
    localStorage.setItem('cor', cor);

    window.location.href = 'situacao.html';
}