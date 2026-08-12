# React Signup Form Validation (useState)

A responsive React Signup Form application using the `useState` hook for real-time input validation, error border coloring (green for valid, red for invalid), and alert feedback for AccioJob project evaluation.

## 🔗 Submission Links
- **GitHub Repository**: [https://github.com/ARAVINTH0022/react-form-validation-app](https://github.com/ARAVINTH0022/react-form-validation-app)
- **Live Deployed App**: [https://aravinth0022.github.io/react-form-validation-app/](https://aravinth0022.github.io/react-form-validation-app/)

## ✨ Key Features & Requirements Covered
1. **Proper Use of `useState` (Part 1)**: Manages state for email, password, confirm password, validation boolean flags, and error messages.
2. **Form Validation Rules (Part 2)**:
   - **Email**: Validates email format containing `@` and `.`.
   - **Password**: Ensures password has a minimum of 8 characters.
   - **Confirm Password**: Ensures confirm password matches password input.
3. **Error Handling & Border Colors (Part 3)**:
   - Input border turns **GREEN** (`border: 2px solid #22c55e`) when valid.
   - Input border turns **RED** (`border: 2px solid #ef4444`) when invalid.
   - Displays clear error message below the input field.
4. **Submit Action (Part 4)**:
   - Triggers `alert("Can't submit the form")` when any input is invalid or missing.
   - Triggers `alert("Form submitted successfully")` when all inputs pass validation.
