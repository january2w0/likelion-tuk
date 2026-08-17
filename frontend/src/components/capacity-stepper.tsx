"use client";

import { useEffect, useState } from "react";
import { MinusIcon, PlusIcon } from "lucide-react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

const MIN_CAPACITY = 1;
const MAX_CAPACITY = 100;

export function CapacityStepper({
  id,
  name,
  form,
  defaultValue = 6,
  onValueChange,
}: {
  id: string;
  name: string;
  form?: string;
  defaultValue?: number;
  onValueChange?: () => void;
}) {
  const [value, setValue] = useState(String(defaultValue));
  const numericValue = Number(value);

  useEffect(() => {
    if (!form) return;
    const resetValue = (event: Event) => {
      if ((event.target as HTMLFormElement | null)?.id === form) {
        setValue(String(defaultValue));
      }
    };

    document.addEventListener("reset", resetValue, true);
    return () => document.removeEventListener("reset", resetValue, true);
  }, [defaultValue, form]);

  function updateBy(delta: number) {
    const currentValue = Number.isInteger(numericValue) ? numericValue : defaultValue;
    const nextValue = Math.min(MAX_CAPACITY, Math.max(MIN_CAPACITY, currentValue + delta));
    setValue(String(nextValue));
    onValueChange?.();
  }

  function normalizeValue() {
    const nextValue = Math.min(
      MAX_CAPACITY,
      Math.max(MIN_CAPACITY, Number.isInteger(numericValue) ? numericValue : defaultValue),
    );
    setValue(String(nextValue));
  }

  return (
    <InputGroup>
      <InputGroupAddon>
        <InputGroupButton
          aria-label="정원 줄이기"
          size="icon-xs"
          disabled={numericValue <= MIN_CAPACITY}
          onClick={() => updateBy(-1)}
        >
          <MinusIcon aria-hidden="true" />
        </InputGroupButton>
      </InputGroupAddon>
      <InputGroupInput
        id={id}
        name={name}
        form={form}
        type="number"
        inputMode="numeric"
        min={MIN_CAPACITY}
        max={MAX_CAPACITY}
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          onValueChange?.();
        }}
        onBlur={normalizeValue}
        className="[appearance:textfield] text-center [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        required
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          aria-label="정원 늘리기"
          size="icon-xs"
          disabled={numericValue >= MAX_CAPACITY}
          onClick={() => updateBy(1)}
        >
          <PlusIcon aria-hidden="true" />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
