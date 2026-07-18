import { Search } from "lucide-react";

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";

export function CoreSearchField({
  id,
  label,
  placeholder,
  description,
  shortcut,
  className,
}: {
  id: string;
  label: string;
  placeholder: string;
  description?: string;
  shortcut?: string;
  className?: string;
}) {
  const descriptionId = description ? `${id}-description` : undefined;

  return (
    <Field className={cn("gap-2", className)}>
      <FieldLabel htmlFor={id} className="sr-only">
        {label}
      </FieldLabel>
      <InputGroup className="h-10 bg-input/70">
        <InputGroupAddon aria-hidden="true">
          <Search className="size-4" />
        </InputGroupAddon>
        <InputGroupInput
          id={id}
          name={id}
          type="search"
          autoComplete="off"
          aria-describedby={descriptionId}
          placeholder={placeholder}
        />
        {shortcut ? (
          <InputGroupAddon align="inline-end">
            <kbd className="rounded-sm border border-border bg-background/70 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              {shortcut}
            </kbd>
          </InputGroupAddon>
        ) : null}
      </InputGroup>
      {description ? (
        <FieldDescription id={descriptionId} className="text-xs">
          {description}
        </FieldDescription>
      ) : null}
    </Field>
  );
}

