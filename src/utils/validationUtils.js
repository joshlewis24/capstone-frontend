// src/utils/validationUtils.js

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateUsername = (username) => {
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
};

export const validatePassword = (password) => {
  const validations = {
    minLength: password.length >= 8,
    hasUppercase: /[A-Z]/.test(password),
    hasLowercase: /[a-z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };
  
  return validations;
};

export const getPasswordStrength = (password) => {
  const validations = validatePassword(password);
  const validCount = Object.values(validations).filter(Boolean).length;
  
  if (validCount < 2) return { strength: 'weak', color: 'red' };
  if (validCount < 4) return { strength: 'medium', color: 'yellow' };
  if (validCount === 5) return { strength: 'strong', color: 'green' };
  return { strength: 'weak', color: 'red' };
};