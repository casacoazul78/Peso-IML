// Selecionar os elementos do DOM

const pesoinput = document.getElementById("peso");
const alturainput = document.getElementById("altura");
const calcularbtn = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultadoIMC");
const classificacao = document.getElementById("classificacaoIMC");

//Calcular o IMC e exibir o resultado

calcularbtn.addEventListener("click", function() {
    const peso = parseFloat(pesoinput.value);
    const altura = parseFloat(alturainput.value);
    const imc = peso / (altura * altura);

    resultado.textContent = `Seu IMC é: ${imc.toFixed(2)}`;

    //Classificaçoes do IMC
    classificacao.className = "";
    if (imc < 18.5) {
        classificacao.textContent = "Classificação: Abaixo do peso";
        classificacao.classList.add("baixo");
    } else if (imc >= 18.5 && imc < 25) {
        classificacao.textContent = "Classificação: Peso normal";
        classificacao.classList.add("normal");
    }   else if (imc >= 25 && imc < 30) {
        classificacao.textContent = "Classificação: Sobrepeso";
        classificacao.classList.add("sobrepeso");
    } else if (imc >= 30 && imc < 35) {
        classificacao.textContent = "Classificação: Obesidade";
        classificacao.classList.add("obesidade");
    } else if (imc >= 35 && imc < 40) {
        
    }
});