// Selecting display
const display = document.getElementById("display");
// Selecting all buttons
const buttons = document.querySelectorAll("button");

let input = ""; // to store current input

// Loop through buttons and add event listener
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("data-value");

    if (value === "AC") {
      // Clear everything
      input = "";
      display.innerText = "0";

    } else if (value === "=") {
      // Evaluate expression
      try {
        // Replace square symbol with math function
        let expression = input.replace(/x²/g, "**2");
        let result = eval(expression); // eval used for simplicity here
        display.innerText = result;
        input = result.toString();
      } catch {
        display.innerText = "Error";
        input = "";
      }

    } else if (value === "x²") {
      // Append square symbol
      input += "x²";
      display.innerText = input;

    } else {
      // Append clicked value
      input += value;
      display.innerText = input;
    }
  });
});
