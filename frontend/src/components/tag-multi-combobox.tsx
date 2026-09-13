"use client";

import { useCallback, useRef, useState } from "react";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const VISIBLE_TAG_COUNT = 2;

export function TagMultiCombobox({
  id,
  options,
  value,
  form,
  onValueChange,
}: {
  id: string;
  options: string[];
  value: string[];
  form?: string;
  onValueChange: (value: string[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(null);
  const scrollPositionRef = useRef(0);
  const selectedTags = new Set(value);
  const visibleTags = value.slice(0, VISIBLE_TAG_COUNT);
  const remainingTagCount = value.length - visibleTags.length;
  const handleTriggerRef = useCallback((node: HTMLButtonElement | null) => {
    setPortalContainer(
      node?.closest<HTMLElement>('[data-slot="dialog-portal"]') ?? null,
    );
  }, []);

  function toggleTag(tag: string) {
    onValueChange(
      selectedTags.has(tag)
        ? value.filter((selectedTag) => selectedTag !== tag)
        : [...value, tag],
    );
  }

  return (
    <>
      {value.map((tag) => (
        <input key={tag} type="hidden" name="tags" value={tag} form={form} />
      ))}

      <Popover
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen);

          if (nextOpen) {
            requestAnimationFrame(() => {
              window.scrollTo({ top: scrollPositionRef.current, behavior: "auto" });
            });
          }
        }}
      >
        <PopoverTrigger
          ref={handleTriggerRef}
          render={
            <Button
              id={id}
              type="button"
              variant="outline"
              role="combobox"
              onPointerDown={() => {
                scrollPositionRef.current = window.scrollY;
              }}
              aria-label={value.length ? `선택된 분야: ${value.join(", ")}` : "분야 선택"}
              className="h-9 w-full justify-between px-3 py-0 font-normal"
            />
          }
        >
          <span className="flex min-w-0 flex-1 flex-nowrap gap-1.5 overflow-hidden">
            {visibleTags.length ? (
              <>
                {visibleTags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
                {remainingTagCount > 0 ? (
                  <Badge variant="neutral">+{remainingTagCount}</Badge>
                ) : null}
              </>
            ) : (
              <span className="text-muted-foreground">분야 선택</span>
            )}
          </span>
          <ChevronsUpDownIcon data-icon="inline-end" className="text-muted-foreground" />
        </PopoverTrigger>

        <PopoverContent
          data-surface="sheet"
          align="start"
          initialFocus={false}
          portalContainer={portalContainer ?? undefined}
          className="w-[var(--anchor-width)] p-0"
        >
          <Command>
            <CommandInput placeholder="분야 검색..." />
            <CommandList>
              <CommandEmpty>일치하는 분야가 없습니다.</CommandEmpty>
              <CommandGroup>
                {options.map((tag) => {
                  const isSelected = selectedTags.has(tag);

                  return (
                    <CommandItem
                      key={tag}
                      value={tag}
                      onSelect={() => toggleTag(tag)}
                      aria-checked={isSelected}
                    >
                      <CheckIcon
                        className={cn(isSelected ? "opacity-100" : "opacity-0")}
                      />
                      {tag}
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </>
  );
}
