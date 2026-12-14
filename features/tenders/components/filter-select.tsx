import { useId } from "react";
import { useDirection } from "@/components/ui/direction";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Base UI Select treats "" as "no selection", so the "All" option uses this value instead.
const ALL_VALUE = "all";

type FilterSelectProps = {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
};

export function FilterSelect({ label, value, options, onChange }: FilterSelectProps) {
  const id = useId();
  const direction = useDirection();

  const items = options.map((option) => ({
    value: option.value || ALL_VALUE,
    label: option.label,
  }));

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id} className="font-normal text-muted-foreground">
        {label}
      </Label>
      <Select
        items={items}
        value={value || ALL_VALUE}
        onValueChange={(selected) => onChange(selected === ALL_VALUE ? "" : (selected ?? ""))}
      >
        <SelectTrigger id={id} className="w-full bg-card">
          <SelectValue />
        </SelectTrigger>
        <SelectContent dir={direction}>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
