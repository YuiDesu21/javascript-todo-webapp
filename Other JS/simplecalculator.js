let firstInput;
let secondInput; 
let operator;
let outputType;
let output;

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


rl.question("First number: ", (num1) => {

    firstInput = Number(num1); 

    rl.question("Operator: ", (op) => {

        operator = op;

        rl.question("Second number: ", (num2) => {

            secondInput = Number(num2);

            if(operator === "+") {

    output = firstInput + secondInput;
    outputType = "Sum";

} else if (operator === "-") {

    output = firstInput - secondInput;
    outputType = "Difference";

} else if (operator === "*") {

    output = firstInput * secondInput;
    outputType = "Product";

} else if (operator === "/") {

    if (secondInput === 0) {

        console.log("MATH ERROR");

    } else {

        output = firstInput / secondInput;
        outputType = "Quotient";

    }

} else if (operator === "%") {

    output = firstInput % secondInput;
    outputType = "Modulo";

} else {
    console.log("Enter a valid expression.")
}

let result = outputType + ": " + output;

console.log(result);

        rl.close();
        });
    });
});






