// Salvar salario
document.getElementById("btnSalvarSalario").addEventListener("click", function () {
    var salario = document.getElementById("salario").value;

    if (salario === "" || salario <= 0) {
        alert("Digite um salário válido!");
        return;
    }

    localStorage.setItem("salarioFixo", salario);
    alert("Salário salvo com sucesso!");
});


// Cadastro
document.getElementById("formcadastro").addEventListener("submit", function (event) {
    event.preventDefault();

    var nome = document.getElementById("nome").value;
    var data = document.getElementById("data").value;
    var valor = Number(document.getElementById("valor").value);

    var lista = JSON.parse(localStorage.getItem("listagem")) || [];

    var despesa = {
        nome: nome,
        data: data,
        valor: valor
    };

    lista.push(despesa);

    localStorage.setItem("listagem", JSON.stringify(lista));

    document.getElementById("formcadastro").reset();

    exibir_registros();
});


// Listagem
function exibir_registros() {
    var lista = JSON.parse(localStorage.getItem("listagem")) || [];
    var output = document.getElementById("output");

    output.innerHTML = "";

    lista.forEach(function(item) {
        let li = document.createElement("li");
        li.textContent =
            "Despesa: " + item.nome +
            " ,Valor: R$" + item.valor.toFixed(2) +
            " ,Data: " + item.data;

        output.appendChild(li);
    });
}


// Resumo
function exibir_resumo() {
    var salario = Number(localStorage.getItem("salarioFixo")) || 0;
    var lista = JSON.parse(localStorage.getItem("listagem")) || [];

    var totalDespesas = 0;

    lista.forEach(function(item) {
        totalDespesas += item.valor;
    });

    var saldo = salario - totalDespesas;

    document.getElementById("resumo-salario").innerText =
        "Salário: R$ " + salario.toFixed(2);

    document.getElementById("resumo-total").innerText =
        "Total de despesas: R$ " + totalDespesas.toFixed(2);

    document.getElementById("resumo-saldo").innerText =
        "Saldo final: R$ " + saldo.toFixed(2);
}


// Mostrar e esconder o resumo
document.getElementById("btnResumo").addEventListener("click", function () {
    var caixa = document.getElementById("caixa-resumo");

    if (caixa.style.display === "none") {
        exibir_resumo();
        caixa.style.display = "block";
        this.textContent = "Esconder Resumo";
    } else {
        caixa.style.display = "none";
        this.textContent = "Mostrar Resumo";
    }
});


// Limpar lista
function limparLista() {
    document.getElementById("output").innerHTML = "";
    localStorage.removeItem("listagem");
    localStorage.removeItem("salarioFixo");
    limparResumo();
}


// Limpar resumo
function limparResumo() {
    document.getElementById("resumo-salario").innerHTML = "";
    document.getElementById("resumo-total").innerHTML = "";
    document.getElementById("resumo-saldo").innerHTML = "";
}


// Limpar dispesas
function limparDespesas() {
    localStorage.removeItem("listagem");
    exibir_registros();
    limparResumo();
}

//Quando abrir o site mostra a lista
window.onload = function () {
    exibir_registros();
};
