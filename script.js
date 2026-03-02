var number = +prompt("Введите количество бананов:");

for (let i = 1; i <= number; i++) {
   if  (i === 1) {
    console.log("Вы купили " + i + " банан");
   } else {
    console.log("Вы купили " + i + " бананов");
   } 
}


let num = +prompt("Введите число:");
let sum = 0;

for (let i = 1; i <= num; i++) {
    if (i % 2 === 0) {
        sum += i;
    }
}
console.log("Сумма всех четных чисел:", sum);


var num1 = +prompt("Введите число:");
var num2 = +prompt("Введите степень:");
var res = 1;
for (let i = 1; i < num2; i++) {
    res = res * num1;
    
}

alert("ответ: " + res);





