var l = parseInt(prompt("digite a quantidade: "));

var somaFinal = 0

function fatorial(n) {
    var fatorial = 1;
    for (var k = 2; k <= n; k++) {
        fatorial *= k;
    }
    return fatorial;
}

var result = ""
for (var i = 1, j = 1; i <= l * 2; i = i + 2, j++){
    
    var termo = 1 / fatorial(i);

    if (j % 2 != 0) {
        result += "1/" + i + "! - ";
        somaFinal += termo;
    } else { 
        result += "1/" + i + "! + ";
        somaFinal -= termo;
    }
}

result = result.slice(0, -3);

console.log(result.trim())
console.log(" = ", somaFinal)
