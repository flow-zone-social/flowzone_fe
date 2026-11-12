"use client";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form";
import { Textarea } from "@/shared/components/ui/textarea";
import { useFormContext } from "react-hook-form";
import type { BasicInfoValues } from "../../schemas/finance-schema";
import { OptionalHint } from "../atoms/optional-hint";

interface DescriptionFieldProps {
  disabled?: boolean;
}

export function DescriptionField({ disabled }: DescriptionFieldProps) {
  const { control } = useFormContext<BasicInfoValues>();

  return (
    <FormField
      control={control}
      name="descriptions"
      render={({ field }) => (
        <FormItem>
          <FormLabel>
            Mô tả <OptionalHint />
          </FormLabel>
          <FormControl>
            <Textarea
              {...field}
              value={field.value ?? ""}
              placeholder="Ghi chú thêm..."
              disabled={disabled}
              className="min-h-20 resize-none"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
