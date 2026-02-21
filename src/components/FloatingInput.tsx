import { useState, useId } from 'react';
import { cn } from '@/utils/cn';

interface FloatingInputProps {
  label: string;
  type?: 'text' | 'email' | 'password' | 'tel' | 'url';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  error?: string;
  success?: string;
  showCharCount?: boolean;
  className?: string;
  disabled?: boolean;
}

export function FloatingInput({
  label,
  type = 'text',
  value,
  onChange,
  placeholder = ' ',
  required,
  minLength,
  maxLength,
  pattern,
  error,
  success,
  showCharCount,
  className,
  disabled,
}: FloatingInputProps) {
  const [focused, setFocused] = useState(false);
  const inputId = useId();
  const errorId = useId();
  const successId = useId();

  const hasValue = value.length > 0;
  const isFocused = focused || hasValue;
  const charCount = value.length;
  const maxChars = maxLength;
  const nearLimit = maxChars && charCount >= maxChars * 0.9;

  const isValid = !error && hasValue && success;
  const isInvalid = !!error && hasValue;

  return (
    <div className={cn('relative', className)}>
      <div className="relative">
        <input
          id={inputId}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          required={required}
          minLength={minLength}
          maxLength={maxLength}
          pattern={pattern}
          disabled={disabled}
          className={cn(
            'peer w-full rounded-lg border bg-white px-4 pt-6 pb-2 text-base text-slate-900 outline-none transition-all duration-200',
            'border-slate-300 placeholder:text-transparent',
            'hover:border-slate-400',
            'focus:border-violet-500 focus:ring-4 focus:ring-violet-200',
            isValid && 'border-green-500 ring-4 ring-green-200',
            isInvalid && 'border-red-500 ring-4 ring-red-200',
            disabled && 'cursor-not-allowed bg-slate-100 opacity-60'
          )}
          aria-describedby={`${error ? errorId : ''} ${success ? successId : ''}`}
          aria-invalid={isInvalid}
          aria-required={required}
        />
        
        <label
          htmlFor={inputId}
          className={cn(
            'pointer-events-none absolute left-4 top-4 origin-left text-slate-500 transition-all duration-200',
            'peer-focus:text-violet-600',
            isFocused && 'top-1 text-xs text-violet-600',
            isValid && 'text-green-600',
            isInvalid && 'text-red-600',
            disabled && 'text-slate-400'
          )}
        >
          {label}
        </label>

        {showCharCount && maxChars && (
          <div
            className={cn(
              'absolute right-4 top-1 text-xs transition-colors',
              nearLimit && 'text-red-600 font-medium',
              !nearLimit && isFocused && 'text-violet-600',
              !isFocused && 'text-slate-400'
            )}
          >
            {charCount} / {maxChars}
          </div>
        )}
      </div>

      {isInvalid && error && (
        <p
          id={errorId}
          className="mt-2 text-sm text-red-600"
          role="alert"
        >
          {error}
        </p>
      )}

      {isValid && success && (
        <p
          id={successId}
          className="mt-2 text-sm text-green-600"
        >
          {success}
        </p>
      )}
    </div>
  );
}
