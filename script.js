
  const display = document.getElementById("display");
  const buttons = document.querySelectorAll("button");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const value = btn.textContent;

      if (value === "C") {
        // Clear the display
        display.value = "";
      } else if (value === "=") {
        // Evaluate the expression
        try {
          display.value = eval(display.value.replace("×", "*").replace("÷", "/"));
        } catch {
          display.value = "Error";
        }
      } else {
        // Append button text to display
        display.value += value;
      }
    });
  });

