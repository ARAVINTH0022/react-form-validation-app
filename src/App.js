function App() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');

  const [emailValid, setEmailValid] = React.useState(null); // null = untouched, true = green, false = red
  const [passwordValid, setPasswordValid] = React.useState(null);
  const [confirmPasswordValid, setConfirmPasswordValid] = React.useState(null);

  const [emailError, setEmailError] = React.useState('');
  const [passwordError, setPasswordError] = React.useState('');
  const [confirmPasswordError, setConfirmPasswordError] = React.useState('');

  const validateEmail = (val) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(val)) {
      setEmailValid(true);
      setEmailError('');
      return true;
    } else {
      setEmailValid(false);
      setEmailError('Invalid email format');
      return false;
    }
  };

  const validatePassword = (val) => {
    if (val.length >= 8) {
      setPasswordValid(true);
      setPasswordError('');
      return true;
    } else {
      setPasswordValid(false);
      setPasswordError('Password must be at least 8 characters');
      return false;
    }
  };

  const validateConfirmPassword = (val, currentPassword) => {
    if (val === currentPassword && val.length > 0) {
      setConfirmPasswordValid(true);
      setConfirmPasswordError('');
      return true;
    } else {
      setConfirmPasswordValid(false);
      setConfirmPasswordError('Passwords do not match');
      return false;
    }
  };

  const handleEmailChange = (e) => {
    const val = e.target.value;
    setEmail(val);
    if (val.trim() === '') {
      setEmailValid(false);
      setEmailError('Email is required');
    } else {
      validateEmail(val);
    }
  };

  const handlePasswordChange = (e) => {
    const val = e.target.value;
    setPassword(val);
    validatePassword(val);
    if (confirmPassword) {
      validateConfirmPassword(confirmPassword, val);
    }
  };

  const handleConfirmPasswordChange = (e) => {
    const val = e.target.value;
    setConfirmPassword(val);
    validateConfirmPassword(val, password);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const isEmailOk = validateEmail(email);
    const isPasswordOk = validatePassword(password);
    const isConfirmPasswordOk = validateConfirmPassword(confirmPassword, password);

    if (isEmailOk && isPasswordOk && isConfirmPasswordOk) {
      alert("Form submitted successfully");
    } else {
      alert("Can't submit the form");
    }
  };

  const getEmailBorderClass = () => {
    if (emailValid === true) return 'input-valid-border';
    if (emailValid === false) return 'input-invalid-border';
    return '';
  };

  const getPasswordBorderClass = () => {
    if (passwordValid === true) return 'input-valid-border';
    if (passwordValid === false) return 'input-invalid-border';
    return '';
  };

  const getConfirmPasswordBorderClass = () => {
    if (confirmPasswordValid === true) return 'input-valid-border';
    if (confirmPasswordValid === false) return 'input-invalid-border';
    return '';
  };

  return (
    <div class="signup-wrapper">
      <div class="signup-card">
        <h2 class="form-title">Create Account</h2>
        <p class="form-subtitle">Please fill in the form to register</p>

        <form onSubmit={handleSubmit} noValidate>
          {/* Email Input */}
          <div class="field-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={handleEmailChange}
              class={`form-input ${getEmailBorderClass()}`}
            />
            {emailError && <span class="error-text">{emailError}</span>}
          </div>

          {/* Password Input */}
          <div class="field-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="At least 8 characters"
              value={password}
              onChange={handlePasswordChange}
              class={`form-input ${getPasswordBorderClass()}`}
            />
            {passwordError && <span class="error-text">{passwordError}</span>}
          </div>

          {/* Confirm Password Input */}
          <div class="field-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
              class={`form-input ${getConfirmPasswordBorderClass()}`}
            />
            {confirmPasswordError && <span class="error-text">{confirmPasswordError}</span>}
          </div>

          {/* Submit Button */}
          <button type="submit" class="submit-btn">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}

const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
