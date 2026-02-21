import { useState, useId } from 'react';
import { cn } from '@/utils/cn';

interface FloatingSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
  required?: boolean;
  error?: string;
  success?: string;
  className?: string;
  disabled?: boolean;
}

export function FloatingSelect({
  label,
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  required,
  error,
  success,
  className,
  disabled,
}: FloatingSelectProps) {
  const [focused, setFocused] = useState(false);
  const selectId = useId();
  const errorId = useId();
  const successId = useId();

  const hasValue = value.length > 0;
  const isFocused = focused || hasValue;

  const isValid = !error && hasValue && success;
  const isInvalid = !!error && hasValue;

  return (
    <div className={cn('relative', className)}>
      <div className="relative">
        <select
          id={selectId}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          disabled={disabled}
          className={cn(
            'peer w-full appearance-none rounded-lg border bg-white px-4 pt-6 pb-2 text-base text-slate-900 outline-none transition-all duration-200',
            'border-slate-300',
            'hover:border-slate-400',
            'focus:border-violet-500 focus:ring-4 focus:ring-violet-200',
            isValid && 'border-green-500 ring-4 ring-green-200',
            isInvalid && 'border-red-500 ring-4 ring-red-200',
            disabled && 'cursor-not-allowed bg-slate-100 opacity-60',
            !hasValue && 'text-slate-400'
          )}
          aria-describedby={`${error ? errorId : ''} ${success ? successId : ''}`}
          aria-invalid={isInvalid}
          aria-required={required}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        
        {/* Custom dropdown arrow */}
        <div
          className={cn(
            'pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 transition-colors',
            'peer-focus:text-violet-600',
            isFocused && 'text-violet-600',
            !isFocused && 'text-slate-400'
          )}
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M5.23 7.21a.75.75 0 011.06.02L10 11.085l3.71-3.855a.75.75 0 111.08 1.04l-4.24 4.4a.75.75 0 01-1.08 0l-4.24-4.4a.75.75 0 01.02-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </div>

        <label
          htmlFor={selectId}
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
