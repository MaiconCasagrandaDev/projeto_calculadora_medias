// Seleciona o formulário da página para poder ouvir quando ele for enviado
const form = document.getElementById("form-atividade");

// Define as imagens que aparecem quando a nota é aprovada ou reprovada
const imgAprovado = '<img src="./imagens/aprovado.png" alt="Emoji celebrando"/>';
const imgReprovado = '<img src="./imagens/reprovado.png" alt="Emoji decepcionado"/>';

// Arrays para guardar os nomes das atividades e as notas digitadas
const atividades = [];
const notas = [];

// HTML que será mostrado na coluna de resultado final
const spanAprovado = `<span class="resultado aprovado">Aprovado</span>`;
const spanReprovado = `<span class="resultado reprovado">Reprovado</span>`;

// Pede ao usuário a nota mínima para considerar uma atividade aprovada
const notaMinima = parseFloat(prompt("Digite a nota mínima: "));

// Variável que vai guardar todo o conteúdo da tabela em formato HTML
let linhas = '';

// Quando o formulário for enviado, executa estas ações
form.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que a página recarregue

    adicionarLinha();
    atualizaTabela();
    atualizaMediaFinal();
});

// Adiciona uma nova atividade e sua nota à lista
function adicionarLinha() {
    const inputNomeAtividade = document.getElementById("nome-atividade");
    const inputNotaAtividade = document.getElementById("nota-atividade");

    // Evita que a mesma atividade seja cadastrada duas vezes
    if(atividades.includes(inputNomeAtividade.value)) {
        alert(`A atividade ${inputNomeAtividade.value} já foi inserida`);
    } else {
        // Guarda os dados no array
        atividades.push(inputNomeAtividade.value);
        notas.push(parseFloat(inputNotaAtividade.value));

        // Cria uma linha da tabela em HTML
        let linha = '<tr>';
        linha += `<td>${inputNomeAtividade.value}</td>`;
        linha += `<td>${inputNotaAtividade.value}</td>`;
        linha += ` <td>${inputNotaAtividade.value >= notaMinima ? imgAprovado : imgReprovado}</td>`;
        linha += '</tr>';

        // Acumula a linha no conteúdo da tabela
        linhas += linha;
    }

    // Limpa os campos do formulário para o próximo cadastro
    inputNomeAtividade.value = '';
    inputNotaAtividade.value = '';
}

// Atualiza o corpo da tabela com o HTML acumulado
function atualizaTabela() {
    const corpoTabela = document.querySelector('tbody');
    corpoTabela.innerHTML = linhas;
}

// Calcula a média final e mostra se o aluno foi aprovado ou reprovado
function atualizaMediaFinal() {
    const mediaFinal = calculaMediaFinal();

    document.getElementById('media-final-valor').innerHTML = mediaFinal.toFixed(2);
    document.getElementById('media-final-resultado').innerHTML = mediaFinal >= notaMinima ? spanAprovado : spanReprovado;
}

// Soma todas as notas e divide pela quantidade de notas
function calculaMediaFinal() {
    let somaDasNotas = 0;

    for (let i = 0; i < notas.length; i++) {
        somaDasNotas += notas[i];
    }

    return somaDasNotas / notas.length;
}


