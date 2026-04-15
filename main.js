let numero;

numero=prompt("Olá, me fale um número entre 0 e 10")

if(numero>0 && numero<10) {
    if(numero>5) {
        alert("O Número ditado é maior que 5")
    } else {
        if(numero<5) {
            alert("O Número é menor que 5")
        } else {
            alert("O Número digitado é igual a 5")
        }
    }
} else {
    alert("Erro: valor inválido")
}