import { Search } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type SearchInputProps = {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
};

export function SearchInput({ label, placeholder, value, onChange }: SearchInputProps) {
  const id = useId();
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
    <div className="flex flex-col gap-2">
      <Label htmlFor={id} className="font-normal text-muted-foreground">
        {label}
      </Label>
      <div className="relative">
        <Search className="pointer-events-none absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          id={id}
          type="search"
          value={text}
          placeholder={placeholder}
          onChange={(event) => setText(event.target.value)}
          className="bg-card ps-8"
        />
      </div>
    </div>
  );
}
