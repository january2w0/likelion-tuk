import { SearchField } from "@/components/ui/search-field";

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
  return (
    <SearchField
      id={id}
      label={label}
      labelHidden
      placeholder={placeholder}
      description={description}
      shortcut={shortcut}
      className={className}
    />
  );
}
