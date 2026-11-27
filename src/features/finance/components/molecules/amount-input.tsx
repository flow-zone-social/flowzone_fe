"use client";
import { Input } from "@/shared/components/ui/input";
import { cn } from "@/shared/lib/utils";
import type * as React from "react";
import { formatAmountInput, parseAmountInput } from "../../utils/finance-utils";

interface AmountInputProps extends Omit<React.ComponentProps<"input">, "value" | "onChange"> {
  value: string;
  onChange: (value: string) => void;
}

export function AmountInput({ value, onChange, className, ...props }: AmountInputProps) {
  return (
    <div className="relative">
      <Input
        {...props}
        inputMode="decimal"
        autoComplete="off"
        value={formatAmountInput(value)}
        onChange={(e) => onChange(parseAmountInput(e.target.value))}
        className={cn("pr-8 tabular-nums", className)}
      />
      <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground">
        ₫
      </span>
    </div>
  );
}
