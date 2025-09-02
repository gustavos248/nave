//Estruturas de repetição
//Para (for) - Eu defino o número de repetições

//contando até 5
console.log('1')
console.log('2')
console.log('3')
console.log('4')
console.log('5')

//estrutura de repetição
//(valor inicial, condição,incremento)
for(let i =0; i<=1000000;i+=10){
    console.log('número:' + i)
}

//contagem regressiva
for(let i = 10; i >= 1; i--){
    console.log('contagem regressiva' + i)
}

//tabuada
let numero = Number(prompt('Digite um número para tabuada'))
for(let i = 1; i <= 10; i++){
    console.log(i + ' x ' + numero + ' = ' + i*numero)
}
