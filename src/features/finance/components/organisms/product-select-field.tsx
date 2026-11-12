"use client";
import { useMemo, useState } from "react";
import { useFinProducts } from "../../hooks/use-finance-catalog";
import type { CatalogOption } from "../../types/finance";
import { CatalogSelect, type CatalogSelectProps } from "../molecules/catalog-select";
import { FormDialog } from "../molecules/form-dialog";
import { ProductForm } from "./product-form";

type ProductSelectFieldProps = Pick<
  CatalogSelectProps,
  "value" | "onChange" | "disabled" | "id" | "aria-invalid" | "aria-describedby"
>;

export function ProductSelectField({ onChange, ...props }: ProductSelectFieldProps) {
  const { data: products, isPending } = useFinProducts();
  const [createName, setCreateName] = useState<string | null>(null);

  const options = useMemo<CatalogOption[]>(
    () =>
      (products ?? []).map((product) => ({
        id: product.id,
        name: product.name,
        avatarUrl: product.avatarUrl,
        subtitle: product.finCategoryName,
      })),
    [products],
  );

  return (
    <>
      <CatalogSelect
        {...props}
        onChange={onChange}
        options={options}
        isLoading={isPending}
        allowClear
        placeholder="Chọn phân loại"
        searchPlaceholder="Tìm phân loại..."
        createLabel="Thêm phân loại mới"
        onCreateNew={setCreateName}
      />
      <FormDialog
        open={createName !== null}
        onOpenChange={(open) => !open && setCreateName(null)}
        title="Thêm phân loại"
        description="Phân loại thuộc một hạng mục, ví dụ Cà phê thuộc Ăn uống."
      >
        <ProductForm
          initialName={createName ?? ""}
          onCreated={(product) => {
            onChange(product.id);
            setCreateName(null);
          }}
        />
      </FormDialog>
    </>
  );
}
