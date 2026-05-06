let numUm;
let mensagem = "";
numUm = Number(prompt("Peça um número e mostre a tabuada dele de 1 até 10"));

for (let i = 1; i < 10; i++) {

    mensagem = `${mensagem} \n
    ${i}  * ${numUm} = ${i * numUm}`;
    alert(mensagem);
}