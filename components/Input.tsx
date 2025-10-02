import React from 'react';
import styles from './Input.module.css';

type InputProps = {
  type: 'text' | 'number' | 'email' | 'password';
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  disabled?: boolean;
  variant?: 'default' | 'outlined';
};

const Input: React.FC<InputProps> = ({
  type,
  value,
  onChange,
  placeholder,
  disabled,
  variant = 'default',
}) => {
  return (
    <input
      className={`${styles.input} ${styles[variant]}`}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
    />
  );
};

export default Input;