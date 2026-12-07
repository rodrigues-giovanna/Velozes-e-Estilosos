// Verificação do veículo
const formulario = document.getElementById("formulario-inscricao");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        // Não deixa a página recarregar
        event.preventDefault();

        // Salva os dados do formulário
        const nome = document.getElementById("nome").value;
        const modelo = document.getElementById("modelo").value;
        const ano = Number(document.getElementById("ano").value);
        const tipo = document.getElementById("tipo").value;

        // Espaço onde aparece o resultado
        const resultado = document.getElementById("resultado");

        // Verifica se o veículo atende aos requisitos
        if (tipo === "esportivo" && ano >= 2015) {

            resultado.textContent = "Inscrição aprovada! " + nome +
            ", seu " + modelo + " foi aprovado para o encontro.";

            resultado.style.color = "#00cc66";

        } else {

            resultado.textContent = "Olá, " + nome +
            "! Seu veículo não atende aos critérios de participação.";

            resultado.style.color = "#ff3333";

        }

    });

}

// Mostrar e esconder detalhes do evento
const botaoDetalhes = document.getElementById("botao-detalhes");
const detalhesEvento = document.getElementById("detalhes-evento");

if (botaoDetalhes && detalhesEvento) {

    botaoDetalhes.addEventListener("click", function() {

        // Alterna a exibição das informações
        detalhesEvento.hidden = !detalhesEvento.hidden;

        // Altera o texto do botão
        if (detalhesEvento.hidden) {
            botaoDetalhes.textContent = "Conheça mais sobre o evento";
        } else {
            botaoDetalhes.textContent = "Mostrar menos";
        }

    });

}

// Acessibilidade: Tamanho da fonte e Tema (Sol e Lua)
const btnAumentar = document.getElementById("btn-aumentar");
const btnDiminuir = document.getElementById("btn-diminuir");
const btnTema = document.getElementById("btn-tema");

if (btnAumentar && btnDiminuir && btnTema) {

    let tamanhoFonte = 16;

    btnAumentar.addEventListener("click", function() {
        if (tamanhoFonte < 24) {
            tamanhoFonte += 2;
            document.body.style.fontSize = tamanhoFonte + "px";
        }
    });

    btnDiminuir.addEventListener("click", function() {
        if (tamanhoFonte > 12) {
            tamanhoFonte -= 2;
            document.body.style.fontSize = tamanhoFonte + "px";
        }
    });

    btnTema.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");
       
        // Acessibilidade
        // Troca o ícone entre Lua e Sol
                if (document.body.classList.contains("light-mode")) {
            btnTema.textContent = "🌙";
        } else {
            btnTema.textContent = "☀️";
        }

        }
    });

}
