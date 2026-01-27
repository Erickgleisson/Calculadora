
var num = document.querySelectorAll('.num');
var igual = document.querySelector('#igual');
var tela = document.querySelector('.tela');
var deleta = document.querySelector('#Delete');
var sinais = document.querySelectorAll('#vezes,#soma,#menos,#divisao');
var resultado;
let operador = null;
let num1='' ;
let num2='' ;

//corrigir o erro de mais de um digito e mover para o node main ecriar um repositio no git e postar la
sinais.forEach(sinais =>{
    sinais.addEventListener('click', () =>{
        tela.value += sinais.innerText;
        operador = sinais.innerText.trim();
        console.log(operador);
    })
})

num.forEach(n => {
    n.addEventListener('click', () =>{
        if(operador === null){
            num1 += Number(n.textContent);
            tela.value = num1;
        } else{
            num2 += Number(n.textContent);
            
            tela.value = num1 + operador + num2;
       }
       
    })
})

igual.addEventListener('click', ()=>{
    
    resultado = new Calculo(num1, num2);
    let valor = resultado.calcular(operador);
    tela.value = valor;
    console.log(resultado)
    console.log('chegou aqui')
    console.log('este e o numero 1 = ' + num1,'este e o numero 2 = ' + num2);

})
// vezes.addEventListener('click', () =>{
//     operador = 'x';
//     resultado = new Calculo(num1, num2);
//     resultado.calcular(operador);
//     tela.textContent = resultado.textContent;
// })
// num.forEach(num => {
//     num.addEventListener('click', () =>{
//         tela.textContent += num.textContent;
//         console.log(tela.textContent)
//     })
// })

deleta.addEventListener('click', () =>{
    tela.value = '';
    num1 = '';
    num2 = '';
    operador = null;
    console.log('Voce limpou a calculadora!')

});

class Calculo{
   
    constructor(num1, num2){
        this.num1 = Number(num1);
        this.num2 = Number(num2);
        this.resultado = null;
    }
    calcular(operador){
    
         console.log(num1,num2);
        
        if(operador === '-'){
           this.resultado = this.num1 - this.num2;
           console.log(this.resultado);
           console.log(`${this.num1} - ${this.num2} = ${this.resultado}`)
        }
            else if(operador === "+"){
                
                this.resultado = this.num1 + this.num2;
                console.log(this.resultado)
                console.log(`${this.num1} + ${this.num2} = ${this.resultado}`)
            }
                else if(operador === "/"){
                    this.resultado = this.num1 / this.num2;
                    console.log(`${this.num1} / ${this.num2} = ${this.resultado}`)
                }
                    else if(operador === "x"){
                        this.resultado = this.num1 * this.num2;
                        console.log(` ${this.num1} * ${this.num2} = ${this.resultado}`)
                    }return this.resultado;
       
    }
    
    apresentar(num1, num2){
        console.log(`Este e o primeiro numero ${this.num1} e este e o segundo numero ${this.num2}`)
    }
}

