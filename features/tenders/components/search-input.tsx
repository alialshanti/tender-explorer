import { Search } from "lucide-react";
import { useEffect, useState } from "react";

type SearchInputProps = {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
};

export function SearchInput({ label, placeholder, value, onChange }: SearchInputProps) {
  const [text, setText] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (text !== value) {
        onChange(text);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [text, value, onChange]);

  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <div className="relative">
        <Search className="absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={text}
          placeholder={placeholder}
          onChange={(event) => setText(event.target.value)}
          className="h-9 w-full rounded-md border bg-card ps-8 pe-2"
        />
      </div>
    </label>
  );
}