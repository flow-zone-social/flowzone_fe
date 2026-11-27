"use client";
import { Button } from "@/shared/components/ui/button";
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/shared/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/components/ui/popover";
import { Spinner } from "@/shared/components/ui/spinner";
import { cn } from "@/shared/lib/utils";
import { CheckIcon, ChevronsUpDownIcon, PlusIcon } from "lucide-react";
import type * as React from "react";
import { useState } from "react";
import { FIN_SELECT_LIMIT } from "../../config/finance-options";
import type { CatalogOption } from "../../types/finance";
import { filterByName } from "../../utils/finance-utils";
import { FinAvatar } from "../atoms/fin-avatar";

const CREATE_ITEM_VALUE = "__create__";

export interface CatalogSelectProps extends Pick<
  React.ComponentProps<"button">,
  "id" | "aria-invalid" | "aria-describedby"
> {
  value?: string;
  onChange: (value: string | undefined) => void;
  options: CatalogOption[];
  isLoading?: boolean;
  disabled?: boolean;
  allowClear?: boolean;
  placeholder: string;
  searchPlaceholder: string;
  createLabel: string;
  onCreateNew: (query: string) => void;
}

export function CatalogSelect({
  value,
  onChange,
  options,
  isLoading,
  disabled,
  allowClear,
  placeholder,
  searchPlaceholder,
  createLabel,
  onCreateNew,
  ...triggerProps
}: CatalogSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const selected = options.find((option) => option.id === value);
  const visible = filterByName(options, query, FIN_SELECT_LIMIT);
  const keyword = query.trim();

  const close = () => {
    setOpen(false);
    setQuery("");
  };

  const handleSelect = (id: string) => {
    onChange(allowClear && id === value ? undefined : id);
    close();
  };

  const handleCreate = () => {
    close();
    onCreateNew(keyword);
  };

  return (
    <Popover open={open} onOpenChange={(next) => (next ? setOpen(true) : close())}>
      <PopoverTrigger asChild>
        <Button
          {...triggerProps}
          type="button"
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className="h-10 w-full justify-between px-3 font-normal"
        >
          {selected ? (
            <span className="flex min-w-0 items-center gap-2">
              <FinAvatar
                src={selected.avatarUrl}
                name={selected.name}
                className="size-6 text-[10px]"
              />
              <span className="truncate">{selected.name}</span>
            </span>
          ) : (
            <span className="truncate text-muted-foreground">{placeholder}</span>
          )}
          <ChevronsUpDownIcon className="text-muted-foreground" />
        </Button>
      </PopoverTrigger>

      <PopoverContent align="start" className="w-(--radix-popover-trigger-width) p-0">
        <Command shouldFilter={false}>
          <CommandInput value={query} onValueChange={setQuery} placeholder={searchPlaceholder} />
          <CommandList>
            {isLoading ? (
              <div className="flex justify-center py-4">
                <Spinner className="size-5" />
              </div>
            ) : visible.length === 0 ? (
              <p className="py-4 text-center text-sm text-muted-foreground">
                Không tìm thấy kết quả
              </p>
            ) : (
              <CommandGroup>
                {visible.map((option) => (
                  <CommandItem
                    key={option.id}
                    value={option.id}
                    onSelect={() => handleSelect(option.id)}
                  >
                    <FinAvatar
                      src={option.avatarUrl}
                      name={option.name}
                      className="size-7 text-xs"
                    />
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate">{option.name}</span>
                      {option.subtitle && (
                        <span className="truncate text-xs text-muted-foreground">
                          {option.subtitle}
                        </span>
                      )}
                    </span>
                    <CheckIcon
                      className={cn("ml-auto", option.id === value ? "opacity-100" : "opacity-0")}
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
            <CommandSeparator />
            <CommandGroup>
              <CommandItem value={CREATE_ITEM_VALUE} onSelect={handleCreate} className="text-brand">
                <PlusIcon className="text-brand" />
                <span className="truncate">{keyword ? `Thêm mới "${keyword}"` : createLabel}</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
