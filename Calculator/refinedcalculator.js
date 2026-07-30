const body = document.querySelector("body");
const display = document.getElementById("expression");
const answer = document.getElementById("result")
const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".op");
const answerButton = document.querySelector(".ans");
const equalsButton = document.querySelector(".equals");
const deleteButton = document.querySelector(".delete");
const clearButton = document.querySelector(".clear");

let currentNumber = "";
let expression = "";
let numbers = [];
let operators = [];

numberButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        console.log(btn.dataset.value);

        currentNumber += btn.dataset.value;
        expression += btn.dataset.value;
        display.textContent = expression;
    });
});

operatorButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        console.log(btn.dataset.value);

        operators.push(btn.dataset.value);
        numbers.push(Number(currentNumber)); 
        currentNumber = "";
        expression += btn.dataset.value;
        display.textContent = expression;
    });
});

answerButton.addEventListener("click", () => {
    numbers.push(Number(currentNumber)); 
    answer.textContent = calc();

});

equalsButton.addEventListener("click", () => { 
    numbers.push(Number(currentNumber)); 
    currentNumber = "";
    answer.textContent = calc();
});

deleteButton.addEventListener("click", () => {
    expression = expression.slice(0, -1);
    display.textContent = expression;
});

clearButton.addEventListener("click", () => {

    currentNumber = "";
    expression = "";
    numbers = [];
    operators = [];
    
    display.textContent = "";
    answer.textContent = "";
});


function calc() {
    let result = numbers[0]; 

    for (let i = 0; i < operators.length; i++) {
        if (operators[i] === "+") {
            result += numbers[i + 1];
        } else if (operators[i] === "-") {
            result -= numbers[i + 1];
        } else if (operators[i] === "/") {
            result /= numbers[i + 1];
        } else if (operators[i] === "*") {
            result *= numbers[i + 1];
        }
    }

    return result;
}


