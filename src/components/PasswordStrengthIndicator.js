// src/components/PasswordStrengthIndicator.js
import React from 'react';
import { Check, X } from 'lucide-react';
import { validatePassword } from '../utils/validationUtils';

const PasswordStrengthIndicator = ({ password, className = "" }) => {
  const validations = validatePassword(password);
  
  const requirements = [
    { key: 'minLength', label: 'At least 8 characters', valid: validations.minLength },
    { key: 'hasUppercase', label: 'One uppercase letter (A-Z)', valid: validations.hasUppercase },
    { key: 'hasLowercase', label: 'One lowercase letter (a-z)', valid: validations.hasLowercase },
    { key: 'hasNumber', label: 'One number (0-9)', valid: validations.hasNumber },
    { key: 'hasSpecialChar', label: 'One special character (!@#$%^&*)', valid: validations.hasSpecialChar },
  ];

  if (!password) return null;

  const validCount = requirements.filter(req => req.valid).length;
  const strengthLevel = validCount < 3 ? 'weak' : validCount < 5 ? 'medium' : 'strong';
  const strengthColor = strengthLevel === 'weak' ? 'text-red-600' : 
                       strengthLevel === 'medium' ? 'text-yellow-600' : 'text-green-600';

  return (
    <div className={`mt-3 p-3 bg-gray-50 rounded-lg border ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">Password Strength:</span>
        <span className={`text-sm font-semibold capitalize ${strengthColor}`}>
          {strengthLevel}
        </span>
      </div>
      
      {/* Progress bar */}
      <div className="mb-3">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-300 ${
              strengthLevel === 'weak' ? 'bg-red-500 w-1/3' :
              strengthLevel === 'medium' ? 'bg-yellow-500 w-2/3' : 'bg-green-500 w-full'
            }`}
          ></div>
        </div>
      </div>

      {/* Requirements list */}
      <div className="space-y-1">
        {requirements.map((req) => (
          <div key={req.key} className="flex items-center text-sm">
            {req.valid ? (
              <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
            ) : (
              <X className="w-4 h-4 text-red-500 mr-2 flex-shrink-0" />
            )}
            <span className={req.valid ? 'text-green-700' : 'text-red-700'}>
              {req.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PasswordStrengthIndicator;