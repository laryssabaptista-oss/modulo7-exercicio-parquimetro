class Parquimetro {
    constructor() {
        this.tabela = [
            { valor: 3.00, tempo: 120 },
            { valor: 1.75, tempo: 60 },
            { valor: 1.00, tempo: 30 }
        ];
    }

    calcular() {
        const valorInserido = parseFloat(document.getElementById("valorInserido").value);
        const resultado = document.getElementById("resultado");

        if (isNaN(valorInserido) || valorInserido <= 0) {
            resultado.textContent = "Digite um valor válido.";
            resultado.className = "resultado erro";
            return;
        }

        if (valorInserido < 1.00) {
            resultado.textContent = "Valor insuficiente. O mínimo é R$ 1,00.";
            resultado.className = "resultado erro";
            return;
        }

        const opcao = this.tabela.find(item => valorInserido >= item.valor);
        const troco = valorInserido - opcao.valor;

        resultado.innerHTML = `
            <strong>Tempo:</strong> ${opcao.tempo} minutos<br>
            <strong>Troco:</strong> R$ ${troco.toFixed(2).replace(".", ",")}
        `;
        resultado.className = "resultado sucesso";
    }

    limpar() {
        document.getElementById("valorInserido").value = "";
        const resultado = document.getElementById("resultado");
        resultado.textContent = "Aguardando pagamento...";
        resultado.className = "resultado";
    }
}

const parquimetro = new Parquimetro();