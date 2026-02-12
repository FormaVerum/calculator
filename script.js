// Function to append character to display
function appendToDisplay(value) {
  document.getElementById('display').value += value;
}

// Function to clear the display
function clearDisplay() {
  document.getElementById('display').value = '';
}

// Function to calculate the result
function calculate() {
  try {
    const display = document.getElementById('display');
    display.value = eval(display.value);  // Using eval to evaluate the mathematical expression
  } catch (error) {
    document.getElementById('display').value = 'Error';  // Show error if the input is invalid
  }
}
