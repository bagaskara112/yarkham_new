import type { InputHTMLAttributes, ReactNode } from "react";
import "./Input.css";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export function Input({
  label,
  error,
  leftIcon,
  rightIcon,
  className = "",
  id,
  ...props
}: InputProps) {
  const inputId = id || `input-${Math.random().toString(36).slice(2, 9)}`;

  return (
    <div className={`form-group ${className}`}>
      {label && (
        <label htmlFor={inputId} className="form-label">
          {label}
        </label>
      )}
      <div className="input-wrapper">
        {leftIcon && (
          <span className="input-icon input-icon-left">{leftIcon}</span>
        )}
        <input
          id={inputId}
          className={`form-input ${error ? "error" : ""} ${leftIcon ? "has-left-icon" : ""} ${rightIcon ? "has-right-icon" : ""}`}
          {...props}
        />
        {rightIcon && (
          <span className="input-icon input-icon-right">{rightIcon}</span>
        )}
      </div>
      {error && <span className="form-error">{error}</span>}
    </div>
  );
}
