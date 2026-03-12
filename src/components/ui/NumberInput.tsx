"use client";

interface NumberInputProps {
  label: string;
  value: number | null;
  onChange: (value: number | null) => void;
  min?: number;
  max?: number;
  required?: boolean;
  helpText?: string;
  error?: string;
  id: string;
}

export default function NumberInput({
  label,
  value,
  onChange,
  min = 0,
  max = 99999,
  required = false,
  helpText,
  error,
  id,
}: NumberInputProps) {
  return (
    <div className="mb-4">
      <label
        htmlFor={id}
        className="mb-1 block text-sm font-medium text-cito-text"
      >
        {label}
        {required && <span className="ml-1 text-cito-error">*</span>}
      </label>
      <input
        type="number"
        id={id}
        value={value ?? ""}
        onChange={(e) => {
          const val = e.target.value;
          onChange(val === "" ? null : parseInt(val, 10));
        }}
        min={min}
        max={max}
        required={required}
        aria-describedby={
          error ? `${id}-error` : helpText ? `${id}-help` : undefined
        }
        aria-invalid={error ? true : undefined}
        className={`w-full rounded-lg border px-3 py-2.5 text-base transition-colors
          focus:outline-none focus:ring-2 focus:ring-cito-primary/30
          ${error ? "border-cito-error" : "border-cito-border"}
          ${error ? "focus:border-cito-error" : "focus:border-cito-primary"}`}
      />
      {helpText && !error && (
        <p id={`${id}-help`} className="mt-1 text-sm text-cito-text-muted">
          {helpText}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-cito-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
