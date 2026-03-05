# SimpleCalculator

## Project Overview
A lightweight web-based calculator that performs basic arithmetic operations. It provides a clean and responsive user interface.

![Screenshot Placeholder](path/to/screenshot.png)

## Tech Stack
- **HTML** – Structure of the calculator UI.
- **CSS** – Styling and responsive layout.
- **JavaScript** – Core logic for calculations and UI interactions.

## Features
- Addition, subtraction, multiplication, and division.
- Clear (C) button to reset the input.
- Delete (←) button to remove the last character.
- Real‑time display of the current expression.
- Error handling: division by zero displays `Error`.
- Responsive design works on desktop and mobile devices.

## Setup Instructions
1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/simple-calculator.git
   cd simple-calculator
   ```
2. **Open the application**
   - Simply open `index.html` in any modern web browser.
3. **Optional: Run with a live server**
   - If you have VS Code, you can use the *Live Server* extension: right‑click `index.html` → *Open with Live Server*.
   - Or start a simple HTTP server:
     ```bash
     npx serve .
     ```

## Usage Guide
- **Number Buttons (0‑9)** – Append the digit to the current expression.
- **Operator Buttons (+, -, *, /)** – Append the operator.
- **Equals (=)** – Evaluate the expression and display the result.
- **Clear (C)** – Reset the display to an empty state.
- **Delete (←)** – Remove the last character from the expression.
- **Error Handling** – If a division by zero occurs, the display shows `Error` and the calculator is reset.
- **Responsive Behavior** – The layout adjusts automatically for smaller screens; buttons resize and stack to maintain usability.

## Development Notes
- **File Structure**
  - `index.html` – Markup for the calculator UI.
  - `style.css` – Styles and media queries for responsiveness.
  - `script.js` – JavaScript handling button events, calculations, and error handling.
- **Adding New Features**
  - Extend the UI in `index.html`.
  - Add corresponding styles in `style.css`.
  - Implement logic in `script.js`, ensuring you update the event listeners and calculation functions accordingly.

## License
This project is open source and available under the MIT License.
