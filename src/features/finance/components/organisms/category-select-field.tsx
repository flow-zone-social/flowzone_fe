"use client";
import { useMemo, useState } from "react";
import { useFinCategories } from "../../hooks/use-finance-catalog";
import type { CatalogOption } from "../../types/finance";
import { CatalogSelect, type CatalogSelectProps } from "../molecules/catalog-select";
import { FormDialog } from "../molecules/form-dialog";
import { CategoryForm } from "./category-form";

type CategorySelectFieldProps = Pick<
  CatalogSelectProps,
  "value" | "onChange" | "disabled" | "id" | "aria-invalid" | "aria-describedby"
>;

export function CategorySelectField({ onChange, ...props }: CategorySelectFieldProps) {
  const { data: categories, isPending } = useFinCategories();
  const [createName, setCreateName] = useState<string | null>(null);

  const options = useMemo<CatalogOption[]>(
    () =>
      (categories ?? []).map((category) => ({
        id: category.id,
        name: category.name,
        avatarUrl: category.avatarUrl,
        subtitle: category.descriptions,
      })),
    [categories],
  );

  return (
    <>
      <CatalogSelect
        {...props}
        onChange={onChange}
        options={options}
        isLoading={isPending}
        placeholder="Chọn hạng mục"
        searchPlaceholder="Tìm hạng mục..."
        createLabel="Thêm hạng mục mới"
        onCreateNew={setCreateName}
      />
      <FormDialog
        open={createName !== null}
        onOpenChange={(open) => !open && setCreateName(null)}
        title="Thêm hạng mục"
        description="Hạng mục là nhóm lớn chứa các phân loại, ví dụ Ăn uống, Di chuyển."
      >
        <CategoryForm
          initialName={createName ?? ""}
          onCreated={(category) => {
            onChange(category.id);
            setCreateName(null);
          }}
        />
      </FormDialog>
    </>
  );
}
