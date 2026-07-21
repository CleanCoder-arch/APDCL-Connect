// ==========================================
// Password Validation Utility
// ==========================================

export const validatePassword = (password) => {
  const rules = {
    minLength: password.length >= 8,
    upperCase: /[A-Z]/.test(password),
    lowerCase: /[a-z]/.test(password),
    number: /\d/.test(password),
    specialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };

  return {
    rules,
    isValid: Object.values(rules).every(Boolean),
  };
};

// ==========================================
// Password Strength
// ==========================================

export const getPasswordStrength = (password) => {
  let score = 0;

  if (password.length >= 8) score++;

  if (/[A-Z]/.test(password)) score++;

  if (/[a-z]/.test(password)) score++;

  if (/\d/.test(password)) score++;

  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++;

  if (score <= 2) {
    return {
      score,
      label: "Weak",
      color: "#ef4444",
      width: "30%",
    };
  }

  if (score === 3 || score === 4) {
    return {
      score,
      label: "Medium",
      color: "#f59e0b",
      width: "65%",
    };
  }

  return {
    score,
    label: "Strong",
    color: "#22c55e",
    width: "100%",
  };
};