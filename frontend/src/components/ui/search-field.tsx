"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";

type SearchFieldProps = Omit<
  React.ComponentProps<"input">,
  "size" | "type"
> & {
  label: React.ReactNode;
  labelHidden?: boolean;
  description?: React.ReactNode;
  error?: React.ReactNode;
  status?: React.ReactNode;
  shortcut?: React.ReactNode;
  controlSize?: "default" | "touch";
  clearLabel?: string;
  onValueChange?: (value: string) => void;
  onClear?: () => void;
  inputClassName?: string;
};

const assignRef = <T,>(ref: React.ForwardedRef<T>, value: T | null) => {
  if (typeof ref === "function") {
    ref(value);
  } else if (ref) {
    ref.current = value;
  }
};

const SearchField = React.forwardRef<HTMLInputElement, SearchFieldProps>(
  function SearchField(
    {
      id,
      name,
      label,
      labelHidden = false,
      description,
      error,
      status,
      shortcut,
      controlSize = "default",
      clearLabel = "검색어 지우기",
      onValueChange,
      onClear,
      onChange,
      value,
      defaultValue,
      disabled,
      readOnly,
      className,
      inputClassName,
      "aria-describedby": ariaDescribedBy,
      autoComplete = "off",
      enterKeyHint = "search",
      ...props
    },
    forwardedRef,
  ) {
    const generatedId = React.useId();
    const inputId = id ?? `search-${generatedId.replaceAll(":", "")}`;
    const descriptionId = description ? `${inputId}-description` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const statusId = status ? `${inputId}-status` : undefined;
    const isControlled = value !== undefined;
    const [uncontrolledValue, setUncontrolledValue] = React.useState(() =>
      String(defaultValue ?? ""),
    );
    const currentValue = isControlled ? String(value ?? "") : uncontrolledValue;
    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const describedBy = [ariaDescribedBy, errorId ?? descriptionId, statusId]
      .filter(Boolean)
      .join(" ") || undefined;

    const setInputRef = React.useCallback(
      (node: HTMLInputElement | null) => {
        inputRef.current = node;
        assignRef(forwardedRef, node);
      },
      [forwardedRef],
    );

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const nextValue = event.currentTarget.value;
      if (!isControlled) setUncontrolledValue(nextValue);
      onChange?.(event);
      onValueChange?.(nextValue);
    };

    const handleClear = () => {
      if (!isControlled) setUncontrolledValue("");
      onValueChange?.("");
      onClear?.();
      inputRef.current?.focus();
    };

    return (
      <Field
        data-invalid={error ? "true" : undefined}
        data-disabled={disabled ? "true" : undefined}
        className={cn("gap-2", className)}
      >
        <FieldLabel htmlFor={inputId} className={labelHidden ? "sr-only" : undefined}>
          {label}
        </FieldLabel>
        <InputGroup
          data-size={controlSize}
          data-disabled={disabled ? "true" : undefined}
        >
          <InputGroupInput
            {...props}
            ref={setInputRef}
            id={inputId}
            name={name ?? inputId}
            type="search"
            value={currentValue}
            disabled={disabled}
            readOnly={readOnly}
            autoComplete={autoComplete}
            enterKeyHint={enterKeyHint}
            aria-invalid={error ? true : props["aria-invalid"]}
            aria-describedby={describedBy}
            onChange={handleChange}
            className={cn(
              "[&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden",
              inputClassName,
            )}
          />
          <InputGroupAddon align="inline-start" aria-hidden="true">
            <Search />
          </InputGroupAddon>
          {currentValue && !disabled && !readOnly ? (
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="icon-sm"
                aria-label={clearLabel}
                onClick={handleClear}
              >
                <X aria-hidden="true" />
              </InputGroupButton>
            </InputGroupAddon>
          ) : shortcut ? (
            <InputGroupAddon align="inline-end">
              <Kbd>{shortcut}</Kbd>
            </InputGroupAddon>
          ) : null}
        </InputGroup>
        {description || error || status ? (
          <div
            data-slot="search-field-meta"
            className="flex min-w-0 items-start justify-between gap-3"
          >
            {error ? (
              <FieldError id={errorId}>{error}</FieldError>
            ) : description ? (
              <FieldDescription id={descriptionId}>{description}</FieldDescription>
            ) : (
              <span />
            )}
            {status ? (
              <span
                id={statusId}
                role="status"
                aria-live="polite"
                className="text-muted-foreground shrink-0 [font-size:var(--sys-type-meta-size)] [font-weight:var(--sys-type-meta-weight)] [line-height:var(--sys-type-meta-leading)] tabular-nums"
              >
                {status}
              </span>
            ) : null}
          </div>
        ) : null}
      </Field>
    );
  },
);

export { SearchField, type SearchFieldProps };
