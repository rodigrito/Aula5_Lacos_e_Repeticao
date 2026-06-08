alert("Bem-Vindo(a) ao jogo de advinhação de um número secreto definido pelo desenvolvedor! (eu)")
alert("A seguir, uma caixa de texto aparecerá, e você terá 3 tentativas para advinhar o número secreto")

const numeroSecreto = 67
let numeroTentativas = 2
let tentativa = Number(prompt("De 0-100, digite sua tentativa: "))

while(numeroTentativas > 0) {
if(tentativa == numeroSecreto){
    alert("Você advinhou")
    numeroTentativas = 0
}
else {
    alert("Tente novamente")
    numeroTentativas = numeroTentativas - 1
    tentativa = Number(prompt("De 0-100, digite sua tentativa: "))

}



}