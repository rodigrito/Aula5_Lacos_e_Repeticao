alert ("Bem-Vindo(a) a calculadora de multiplicação!")
alert ("Primeiro, digite o número que vai exibir sua tabuada.")

let numeroMultiplicado = Number(prompt("Digite aqui o número de sua preferência: "))

//tabuada -->

let inicioTabuada = 1

while (inicioTabuada <= 10){
    let resultado = numeroMultiplicado * inicioTabuada
    alert (`O resultado de ${numeroMultiplicado} * ${inicioTabuada} é ${resultado}`)
    inicioTabuada = inicioTabuada + 1
}
alert ("Fim!")

