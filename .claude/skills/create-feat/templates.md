# create-feat templates — worked example `budget`

Feature `budget` ("Ngân sách"), access `(user)`, capabilities: list + create form, optional detail page.
Rename `budget` / `Budget` / `BUDGET` / "ngân sách" for the real feature. Drop sections the feature doesn't need.

## Service

```ts
// src/services/budget/budget-api.ts
import { apiGet, apiPost } from "@/services/core/api-service";
import type { ApiResponse } from "@/shared/types/api-response";

// Placeholder contract — replace paths and fields with the real backend API.
export interface BudgetResponse {
  id: string;
  name: string;
  createdAt: string;
}

export interface BudgetRequest {
  name: string;
}

export const getBudgets = async (): Promise<ApiResponse<BudgetResponse[]> | null> =>
  apiGet<BudgetResponse[]>("/budgets");

export const createBudget = async (
  data: BudgetRequest,
): Promise<ApiResponse<BudgetResponse> | null> => apiPost<BudgetResponse>("/budgets", data);
```

```ts
// src/services/budget/budget.key.ts
export const budgetKeys = {
  all: ["budget"] as const,
  list: () => ["budget", "list"] as const,
  detail: (id: string) => ["budget", "detail", id] as const,
} as const;
```

## Types

```ts
// src/features/budget/types/budget.ts
export type { BudgetResponse as Budget, BudgetRequest } from "@/services/budget/budget-api";
```

## Hooks

```ts
// src/features/budget/hooks/use-budgets.ts
"use client";
import { getBudgets } from "@/services/budget/budget-api";
import { budgetKeys } from "@/services/budget/budget.key";
import { useQuery } from "@tanstack/react-query";

export function useBudgets() {
  const query = useQuery({ queryKey: budgetKeys.list(), queryFn: () => getBudgets() });

  return {
    budgets: query.data?.data ?? [],
    isPending: query.isPending,
    // API errors resolve instead of throwing, so isError is derived from the response.
    isError: !query.isPending && !query.data?.data,
  };
}
```

```ts
// src/features/budget/hooks/use-budget-mutations.ts
"use client";
import { createBudget } from "@/services/budget/budget-api";
import { budgetKeys } from "@/services/budget/budget.key";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateBudget() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBudget,
    onSuccess: (resp) => {
      if (resp?.data) queryClient.invalidateQueries({ queryKey: budgetKeys.list() });
    },
  });
}
```

## Form (only when the feature creates or edits data)

```ts
// src/features/budget/schemas/budget-schema.ts
import { z } from "zod";

export const budgetSchema = z.object({
  name: z.string().trim().min(1, "Vui lòng nhập tên ngân sách"),
});

export type BudgetFormValues = z.infer<typeof budgetSchema>;
```

```ts
// src/features/budget/hooks/use-budget-form.ts
"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { budgetSchema, type BudgetFormValues } from "../schemas/budget-schema";
import { useCreateBudget } from "./use-budget-mutations";

export function useBudgetForm(onCreated: () => void) {
  const form = useForm<BudgetFormValues>({
    resolver: zodResolver(budgetSchema),
    defaultValues: { name: "" },
  });
  const { mutateAsync } = useCreateBudget();

  const submit = form.handleSubmit(async (values) => {
    const resp = await mutateAsync(values);
    if (!resp?.data) {
      toast.error(resp?.message ?? "Tạo ngân sách thất bại");
      return;
    }
    toast.success("Đã tạo ngân sách");
    form.reset();
    onCreated();
  });

  return { form, submit, isSubmitting: form.formState.isSubmitting };
}
```

If this form sits in a dialog that opens from inside another form, return `submit: isolateSubmit(submit)` instead (CLAUDE.md pattern 6) — otherwise its submit event bubbles up and submits the parent form too.

```tsx
// src/features/budget/components/organisms/budget-form.tsx
"use client";
import { Button } from "@/shared/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form";
import { Input } from "@/shared/components/ui/input";
import { Spinner } from "@/shared/components/ui/spinner";
import { useBudgetForm } from "../../hooks/use-budget-form";

interface BudgetFormProps {
  onCreated: () => void;
}

export function BudgetForm({ onCreated }: BudgetFormProps) {
  const { form, submit, isSubmitting } = useBudgetForm(onCreated);

  return (
    <Form {...form}>
      <form onSubmit={submit} className="flex flex-col gap-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tên ngân sách</FormLabel>
              <FormControl>
                <Input {...field} placeholder="VD: Ăn uống tháng 12" disabled={isSubmitting} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isSubmitting} className="self-end">
          {isSubmitting && <Spinner />}
          Tạo ngân sách
        </Button>
      </form>
    </Form>
  );
}
```

## Components

```tsx
// src/features/budget/components/molecules/budget-item.tsx
import type { Budget } from "../../types/budget";

interface BudgetItemProps {
  budget: Budget;
}

export function BudgetItem({ budget }: BudgetItemProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border bg-background p-3">
      <p className="truncate text-sm font-medium">{budget.name}</p>
    </div>
  );
}
```

```tsx
// src/features/budget/components/organisms/budget-list.tsx
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/shared/components/ui/empty";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { PiggyBankIcon } from "lucide-react";
import type { Budget } from "../../types/budget";
import { BudgetItem } from "../molecules/budget-item";

interface BudgetListProps {
  budgets: Budget[];
  isPending: boolean;
  isError: boolean;
}

export function BudgetList({ budgets, isPending, isError }: BudgetListProps) {
  if (isPending) {
    return (
      <div className="flex flex-col gap-2">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-14 rounded-xl" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        Không tải được danh sách ngân sách. Vui lòng thử lại sau.
      </p>
    );
  }

  if (budgets.length === 0) {
    return (
      <Empty className="border bg-background">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <PiggyBankIcon />
          </EmptyMedia>
          <EmptyTitle>Chưa có ngân sách nào</EmptyTitle>
          <EmptyDescription>Tạo ngân sách đầu tiên để bắt đầu theo dõi.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {budgets.map((budget) => (
        <BudgetItem key={budget.id} budget={budget} />
      ))}
    </div>
  );
}
```

```tsx
// src/features/budget/components/pages/budget-feature.tsx
"use client";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { useBudgets } from "../../hooks/use-budgets";
import { BudgetForm } from "../organisms/budget-form";
import { BudgetList } from "../organisms/budget-list";

export default function BudgetFeature() {
  const { budgets, isPending, isError } = useBudgets();
  const [isCreateOpen, setCreateOpen] = useState(false);

  return (
    // pt-16 on mobile clears the fixed header rendered by the (user) layout
    <div className="mx-auto w-full max-w-160 px-3 pt-16 pb-20 sm:px-4 sm:pt-6 sm:pb-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h1 className="text-xl font-semibold">Ngân sách</h1>
        <Button onClick={() => setCreateOpen(true)}>
          <PlusIcon />
          Tạo mới
        </Button>
      </div>

      <BudgetList budgets={budgets} isPending={isPending} isError={isError} />

      <Dialog open={isCreateOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tạo ngân sách</DialogTitle>
            <DialogDescription>Đặt tên cho ngân sách mới của bạn.</DialogDescription>
          </DialogHeader>
          <BudgetForm onCreated={() => setCreateOpen(false)} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
```

```ts
// src/features/budget/index.ts
export { default as BudgetFeature } from "./components/pages/budget-feature";
```

## Route

```tsx
// src/app/(user)/budget/page.tsx
"use client";
import dynamic from "next/dynamic";

const BudgetFeature = dynamic(() => import("@/features/budget/components/pages/budget-feature"), {
  ssr: false,
});

export default function BudgetPage() {
  return <BudgetFeature />;
}
```

```ts
// src/shared/config/routes.ts — two edits
export const ROUTES = {
  // …
  BUDGET: "/budget",
  // …
} as const;

export const USER_PATHS = [
  // …
  ROUTES.BUDGET,
] as const;
```

## Optional: detail page `/budget/[id]`

```ts
// add to src/services/budget/budget-api.ts
export const getBudgetDetail = async (id: string): Promise<ApiResponse<BudgetResponse> | null> =>
  apiGet<BudgetResponse>(`/budgets/${id}`);

// src/features/budget/hooks/use-budget-detail.ts
export function useBudgetDetail(id: string) {
  return useQuery({
    queryKey: budgetKeys.detail(id),
    queryFn: () => getBudgetDetail(id),
    enabled: Boolean(id),
  });
}

// src/features/budget/components/pages/budget-detail-feature.tsx
export default function BudgetDetailFeature() {
  const { id } = useParams<{ id: string }>();
  const { data, isPending } = useBudgetDetail(id);
  // render data?.data; treat !data?.data after loading as "not found / error"
}

// src/app/(user)/budget/[id]/page.tsx — same shell as above, importing budget-detail-feature
// routes.ts: BUDGET_DETAIL: (id: string) => `/budget/${id}` — already gated by the /budget prefix
```
