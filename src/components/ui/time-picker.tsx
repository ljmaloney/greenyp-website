
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Clock } from 'lucide-react';
import { cn } from "@/lib/utils";
import { formatTime, parseTime, type TimeParts } from "@/utils/timeFormat";

interface TimePickerProps {
  value?: string;
  onChange: (time: string) => void;
  placeholder?: string;
  className?: string;
  defaultPeriod?: 'AM' | 'PM';
}

const TimePicker = ({ value, onChange, placeholder = "Select time", className, defaultPeriod = 'AM' }: TimePickerProps) => {
  const [parts, setParts] = useState<TimeParts>(
    () => (value && parseTime(value, defaultPeriod)) || { hour: '', minute: '', period: defaultPeriod }
  );
  const [previousValue, setPreviousValue] = useState(value);

  if (value !== previousValue) {
    setPreviousValue(value);
    if (value) {
      const parsed = parseTime(value, defaultPeriod);
      if (parsed) setParts(parsed);
    } else {
      setParts({ ...parts, period: defaultPeriod });
    }
  }

  // Report a time only once every part has been chosen
  const updateParts = (changes: Partial<TimeParts>) => {
    const next = { ...parts, ...changes };
    setParts(next);
    if (next.hour && next.minute && next.period) {
      onChange(formatTime(next));
    }
  };

  const hours = Array.from({ length: 12 }, (_, i) => (i + 1).toString());
  const minutes = Array.from({ length: 12 }, (_, i) => (i * 5).toString().padStart(2, '0'));

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <Select value={parts.hour} onValueChange={(hour) => updateParts({ hour })}>
        <SelectTrigger className="w-16">
          <SelectValue placeholder="Hr" />
        </SelectTrigger>
        <SelectContent className="z-[250]">
          {hours.map(h => (
            <SelectItem key={h} value={h}>{h}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      
      <span className="text-gray-500 px-1">:</span>
      
      <Select value={parts.minute} onValueChange={(minute) => updateParts({ minute })}>
        <SelectTrigger className="w-16">
          <SelectValue placeholder="Min" />
        </SelectTrigger>
        <SelectContent className="z-[250]">
          {minutes.map(m => (
            <SelectItem key={m} value={m}>{m}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      
      <Select value={parts.period} onValueChange={(period) => updateParts({ period })}>
        <SelectTrigger className="w-16">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="z-[250]">
          <SelectItem value="AM">AM</SelectItem>
          <SelectItem value="PM">PM</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export { TimePicker };
