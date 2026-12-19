import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

/*
 * Accessible form fields.
 * Each field links its label, hint and error message to the input
 * (htmlFor / aria-describedby / aria-invalid), so screen readers announce them correctly.
 */

const control =
  "w-full rounded-xs border bg-white px-4 text-[1rem] text-ink placeholder:text-ink-muted/60 " +
  "transition-[border-color,box-shadow] duration-200 " +
  "focus:outline-none focus:border-navy focus:ring-4 focus:ring-gold/25 " +
  "disabled:cursor-not-allowed disabled:bg-ivory";

const stateBorder = (invalid?: boolean) =>
  invalid ? "border-error focus:border-error focus:ring-error/15" : "border-line hover:border-ink-muted/50";

type FieldBase = {
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
};

function FieldShell({
  id,
  label,
  hint,
  error,
  optional,
  required,
  children,
}: FieldBase & { id: string; required?: boolean; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-sm font-semibold text-ink">
        <span>
          {label}
          {required && (
            <span aria-hidden className="ml-0.5 text-gold-deep">
              *
            </span>
          )}
        </span>
        {optional && <span className="text-xs font-normal text-ink-muted">Optional</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-sm text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-error">
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(id: string, hint?: string, error?: string) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

export function Input({
  label,
  hint,
  error,
  optional,
  className,
  id: idProp,
  ...props
}: FieldBase & ComponentPropsWithoutRef<"input">) {
  const auto = useId();
  const id = idProp ?? auto;
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={optional} required={props.required}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, "h-12", stateBorder(!!error), className)}
        {...props}
      />
    </FieldShell>
  );
}

export function Textarea({
  label,
  hint,
  error,
  optional,
  className,
  id: idProp,
  rows = 5,
  ...props
}: FieldBase & ComponentPropsWithoutRef<"textarea">) {
  const auto = useId();
  const id = idProp ?? auto;
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={optional} required={props.required}>
      <textarea
        id={id}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, "resize-y py-3 leading-relaxed", stateBorder(!!error), className)}
        {...props}
      />
    </FieldShell>
  );
}

export function Select({
  label,
  hint,
  error,
  optional,
  className,
  id: idProp,
  options,
  placeholder = "Select…",
  ...props
}: FieldBase &
  ComponentPropsWithoutRef<"select"> & {
    options: ReadonlyArray<{ value: string; label: string }>;
    placeholder?: string;
  }) {
  const auto = useId();
  const id = idProp ?? auto;
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={optional} required={props.required}>
      <div className="relative">
        <select
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          className={cn(control, "h-12 appearance-none pr-11", stateBorder(!!error), className)}
          defaultValue=""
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
        <ChevronDown
          aria-hidden
          strokeWidth={1.75}
          className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink-muted"
        />
      </div>
    </FieldShell>
  );
}

export function Checkbox({
  label,
  error,
  className,
  id: idProp,
  ...props
}: { label: ReactNode; error?: string } & Omit<ComponentPropsWithoutRef<"input">, "type">) {
  const auto = useId();
  const id = idProp ?? auto;
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            "mt-1 size-[1.125rem] shrink-0 cursor-pointer rounded-[3px] border-line accent-navy",
            className,
          )}
          {...props}
        />
        <label htmlFor={id} className="cursor-pointer text-sm leading-relaxed text-ink-muted">
          {label}
        </label>
      </div>
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-error">
          {error}
        </p>
      )}
    </div>
  );
}

/** Success / error message shown after a form is submitted. Announced by screen readers. */
export function FormStatus({
  status,
  children,
}: {
  status: "success" | "error";
  children: ReactNode;
}) {
  return (
    <div
      role={status === "error" ? "alert" : "status"}
      className={cn(
        "rounded-xs border-l-4 px-4 py-3 text-sm",
        status === "success"
          ? "border-success bg-success/8 text-success"
          : "border-error bg-error/8 text-error",
      )}
    >
      {children}
    </div>
  );
}
