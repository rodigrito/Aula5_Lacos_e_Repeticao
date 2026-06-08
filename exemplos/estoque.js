alert("Bem-Vindo")
alert("Consulta de estoque de relógios")

let estoqueNumero = Number(prompt("Coloque o número de relógios no estoque: "))
let estoqueMinimo = 15

if (estoqueNumero < estoqueMinimo){
    alert("Estoque muito baixo")
}
else {alert("Ok")
}