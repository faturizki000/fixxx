import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
}

export default function Button({ text, className = '', ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`rounded bg-blue-600 px-4 py-2 text-white shadow transition hover:bg-blue-700 disabled:opacity-50 ${className}`}
      {...props}
    >
      {text}
    </button>
  );
}
