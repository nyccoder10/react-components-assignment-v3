import React, { useState } from 'react';

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  clearable?: boolean;
  passwordToggle?: boolean;
  theme?: 'light' | 'dark';
}

const variants = {
  filled: 'bg-gray-100 border border-gray-300',
  outlined: 'border border-gray-400',
  ghost: 'border-0 border-b border-gray-300 bg-transparent',
};

const sizes = {
  sm: 'px-2 py-1 text-sm',
  md: 'px-3 py-2 text-base',
  lg: 'px-4 py-3 text-lg',
};

export const InputField: React.FC<InputFieldProps> = ({
  value = '',
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = 'outlined',
  size = 'md',
  clearable = false,
  passwordToggle = false,
  theme = 'light',
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const inputType = passwordToggle && !showPassword ? 'password' : 'text';

  const handleClear = () => {
    if (onChange) {
      const event = {
        target: { value: '' },
      } as React.ChangeEvent<HTMLInputElement>;
      onChange(event);
    }
  };

  return (
    <div className={`flex flex-col w-full ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
      {label && <label className="mb-1 font-medium" htmlFor="input-field">{label}</label>}
      <div className="relative flex items-center">
        <input
          id="input-field"
          type={inputType}
          className={`${variants[variant]} ${sizes[size]} rounded focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 ${invalid ? 'border-red-500' : ''} w-full text-gray-900 ${theme === 'dark' ? 'bg-gray-700 placeholder-gray-300 text-white' : 'bg-white placeholder-gray-500'} `}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={invalid}
          aria-describedby={errorMessage ? 'error-message' : helperText ? 'helper-text' : undefined}
        />
        {clearable && value && !disabled && (
          <button
            className="absolute right-8 text-gray-500 hover:text-gray-700"
            onClick={handleClear}
            aria-label="Clear input"
            type="button"
          >
            &#x2715;
          </button>
        )}
        {passwordToggle && !disabled && (
          <button
            className="absolute right-2 text-gray-500 hover:text-gray-700"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            type="button"
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        )}
      </div>
      {errorMessage ? (
        <p id="error-message" className="text-sm text-red-600 mt-1">{errorMessage}</p>
      ) : (
        helperText && <p id="helper-text" className="text-sm text-gray-500 mt-1">{helperText}</p>
      )}
    </div>
  );
};
