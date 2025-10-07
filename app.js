/*-------------------------------- Constants --------------------------------*/
const buttons = document.querySelectorAll('.button');
const display = document.querySelector('.display');
/*-------------------------------- Variables --------------------------------*/
const calculator = document.querySelector('#calculator');

// Variables to store our numbers and operation
let firstNumber = 0;
let secondNumber = 0;
let operation = '';

/*------------------------ Cached Element References ------------------------*/

/*----------------------------- Event Listeners -----------------------------*/
calculator.addEventListener('click', (event) => {
  let whatWasClicked = event.target.innerText;
  
  if (whatWasClicked === '1') {
    addNumber('1');
  }
  if (whatWasClicked === '2') {
    addNumber('2');
  }
  if (whatWasClicked === '3') {
    addNumber('3');
  }
  if (whatWasClicked === '4') {
    addNumber('4');
  }
  if (whatWasClicked === '5') {
    addNumber('5');
  }
  if (whatWasClicked === '6') {
    addNumber('6');
  }
  if (whatWasClicked === '7') {
    addNumber('7');
  }
  if (whatWasClicked === '8') {
    addNumber('8');
  }
  if (whatWasClicked === '9') {
    addNumber('9');
  }
  if (whatWasClicked === '0') {
    addNumber('0');
  }
  
  if (whatWasClicked === '+') {
    setOperation('+');
  }
  if (whatWasClicked === '-') {
    setOperation('-');
  }
  if (whatWasClicked === '*') {
    setOperation('*');
  }
  if (whatWasClicked === '/') {
    setOperation('/');
  }
  
  if (whatWasClicked === '=') {
    calculate();
  }
  
  if (whatWasClicked === 'C') {
    clearAll();
  }
});

/*-------------------------------- Functions --------------------------------*/

// Function to add a number to the display
function addNumber(number) {
    display.textContent = display.textContent + number;
}

// Function to set the operation (+, -, *, /)
function setOperation(op) {
    firstNumber = Number(display.textContent);
    operation = op;
    display.textContent = '';
}

// Function to calculate the answer
function calculate() {
    secondNumber = Number(display.textContent);
    let answer = 0;
    
    if (operation === '+') {
        answer = firstNumber + secondNumber;
    }
    if (operation === '-') {
        answer = firstNumber - secondNumber;
    }
    if (operation === '*') {
        answer = firstNumber * secondNumber;
    }
    if (operation === '/') {
        answer = firstNumber / secondNumber;
    }
    
    display.textContent = answer;
}

// Function to clear everything
function clearAll() {
    display.textContent = '';
    firstNumber = 0;
    secondNumber = 0;
    operation = '';
}

// Math functions (you can use these if you want)
function add(num1, num2) {
  return num1 + num2;
}

function subtract(num1, num2) {
  return num1 - num2;
}

function multiply(num1, num2) {
  return num1 * num2;
}

function divide(num1, num2) {
  return num1 / num2;
}