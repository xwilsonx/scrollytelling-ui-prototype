import React, { useState, useEffect } from 'react';

interface BufferedInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement>, 'onChange'> {
  value: string;
  onChange: (val: string) => void;
  isTextarea?: boolean;
}

export function BufferedInput({ value, onChange, isTextarea = false, className, ...props }: BufferedInputProps) {
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const Component = isTextarea ? 'textarea' : 'input';

  return (
    // @ts-ignore
    <Component
      className={className}
      value={localValue}
      onChange={(e: any) => setLocalValue(e.target.value)}
      onBlur={() => onChange(localValue)}
      {...props}
    />
  );
}
