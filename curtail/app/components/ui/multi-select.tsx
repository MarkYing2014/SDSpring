import React, { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface MultiSelectProps {
  options: { label: string; value: string }[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder: string;
}

export function MultiSelect({ options, value, onChange, placeholder }: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleValueChange = (newValue: string) => {
    const updatedValue = value.includes(newValue)
      ? value.filter(v => v !== newValue)
      : [...value, newValue];
    onChange(updatedValue);
  };

  return (
    <Select
      open={isOpen}
      onOpenChange={setIsOpen}
      value={value.join(',')}
      onValueChange={() => {}}
    >
      <SelectTrigger className="w-full">
        <SelectValue placeholder={placeholder}>
          {value.length > 0 ? `${value.length} selected` : placeholder}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {options.map(option => (
          <SelectItem
            key={option.value}
            value={option.value}
            onSelect={() => handleValueChange(option.value)}
          >
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={value.includes(option.value)}
                onChange={() => {}}
                className="mr-2"
              />
              {option.label}
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}