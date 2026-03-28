let num1=7;
let num2 =10;
console.log(num1,num2)

const tempo=num1;
num1=num2;
num2=tempo;
console.log(num1,num2)

[num1,num2]=[num2,num1];
console.log(num1,num2);