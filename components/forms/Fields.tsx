"use client";

import type { ReactNode } from "react";

const base =
  "w-full rounded-md border bg-white px-4 py-3 text-base outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

export function Field({
  label,
  name,
  error,
  required,
  optionalLabel,
  hint,
  children,
  className = "",
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  optionalLabel?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-gray-700">
        {label}
        {required ? <span className="ms-1 text-red-600">*</span> : optionalLabel && <span className="ms-1 text-xs font-normal text-gray-400">{optionalLabel}</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
      {error && (
        <p id={`${name}-error`} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & { name: string; invalid?: boolean };

export function TextInput({ invalid, className = "", ...props }: InputProps) {
  return (
    <input
      id={props.name}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? `${props.name}-error` : undefined}
      className={`${base} ${invalid ? "border-red-400" : "border-gray-200"} ${className}`}
      {...props}
    />
  );
}

export function TextArea({
  invalid,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { name: string; invalid?: boolean }) {
  return (
    <textarea
      id={props.name}
      rows={4}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? `${props.name}-error` : undefined}
      className={`${base} ${invalid ? "border-red-400" : "border-gray-200"}`}
      {...props}
    />
  );
}

export function Select({
  invalid,
  options,
  placeholder,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  name: string;
  invalid?: boolean;
  placeholder: string;
  options: { value: string; label: string }[];
}) {
  return (
    <select
      id={props.name}
      defaultValue=""
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? `${props.name}-error` : undefined}
      className={`${base} ${invalid ? "border-red-400" : "border-gray-200"}`}
      {...props}
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

/** Radio buttons styled as selectable cards. */
export function ChoiceCards({
  name,
  options,
  invalid,
  columns = 2,
}: {
  name: string;
  invalid?: boolean;
  columns?: 2 | 3;
  options: { value: string; label: string; body?: string }[];
}) {
  return (
    <div
      role="radiogroup"
      id={name}
      className={`grid gap-3 ${columns === 3 ? "grid-cols-2 sm:grid-cols-3" : "sm:grid-cols-2"}`}
    >
      {options.map((o) => (
        <label
          key={o.value}
          className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition has-[:checked]:border-brand has-[:checked]:bg-brand-light has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand/30 ${
            invalid ? "border-red-400" : "border-gray-200 hover:border-brand/50"
          }`}
        >
          <input type="radio" name={name} value={o.value} className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-brand)]" />
          <span>
            <span className="block font-semibold text-brand-dark">{o.label}</span>
            {o.body && <span className="mt-1 block text-sm text-gray-600">{o.body}</span>}
          </span>
        </label>
      ))}
    </div>
  );
}

export function CheckboxGroup({ name, options }: { name: string; options: { value: string; label: string }[] }) {
  return (
    <div id={name} className="grid gap-2 sm:grid-cols-2">
      {options.map((o) => (
        <label
          key={o.value}
          className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 px-4 py-3 transition hover:border-brand/50 has-[:checked]:border-brand has-[:checked]:bg-brand-light"
        >
          <input type="checkbox" name={name} value={o.value} className="h-4 w-4 shrink-0 accent-[var(--color-brand)]" />
          <span className="text-sm text-gray-800">{o.label}</span>
        </label>
      ))}
    </div>
  );
}
