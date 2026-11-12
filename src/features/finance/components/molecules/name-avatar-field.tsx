"use client";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form";
import { Input } from "@/shared/components/ui/input";
import { useFormContext } from "react-hook-form";
import type { AvatarUploadState } from "../../hooks/use-avatar-upload";
import type { BasicInfoValues } from "../../schemas/finance-schema";
import { AvatarUploadField } from "./avatar-upload-field";

interface NameAvatarFieldProps {
  avatar: Pick<AvatarUploadState, "previewUrl" | "selectFile">;
  label: string;
  placeholder: string;
  disabled?: boolean;
}

export function NameAvatarField({ avatar, label, placeholder, disabled }: NameAvatarFieldProps) {
  const { control } = useFormContext<BasicInfoValues>();

  return (
    <div className="flex items-start gap-3">
      <AvatarUploadField
        previewUrl={avatar.previewUrl}
        onSelect={avatar.selectFile}
        disabled={disabled}
      />
      <FormField
        control={control}
        name="name"
        render={({ field }) => (
          <FormItem className="flex-1">
            <FormLabel>{label}</FormLabel>
            <FormControl>
              <Input {...field} placeholder={placeholder} disabled={disabled} className="h-10" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
