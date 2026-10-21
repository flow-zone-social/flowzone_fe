import { Empty, EmptyHeader, EmptyMedia, EmptyTitle } from "@/shared/components/ui/empty";
import { Skeleton } from "@/shared/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import { cn } from "@/shared/lib/utils";
import { Inbox } from "lucide-react";
import type { ReactNode } from "react";

interface GlobalTableProps<T> {
  headers: string[];
  loading?: boolean;
  data: T[];
  renderRow: (item: T, index: number) => ReactNode;
  getRowKey: (item: T, index: number) => string | number;
  rowClassName?: (item: T, index: number) => string;
  emptyText?: ReactNode;
  showIndex?: boolean;
  className?: string;
  bodyClassName?: string;
  skeleton?: () => ReactNode;
  skeletonRowCount?: number;
}

export default function GlobalTable<T>({
  headers,
  loading = false,
  data,
  renderRow,
  getRowKey,
  rowClassName,
  emptyText,
  showIndex = true,
  className,
  bodyClassName,
  skeleton,
  skeletonRowCount = 8,
}: GlobalTableProps<T>) {
  const totalCols = headers.length + (showIndex ? 1 : 0);
  const isEmpty = loading || data.length === 0;

  return (
    <Table className={cn("table-fixed", className)}>
      <TableHeader>
        <TableRow className="bg-accent text-xs text-muted-foreground">
          {showIndex && (
            <TableHead scope="col" className="ps-2 pe-4 text-center font-normal">
              STT
            </TableHead>
          )}
          {headers.map((header) => (
            <TableHead key={header} scope="col" className="px-2 font-normal">
              {header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody className={bodyClassName}>
        {isEmpty ? (
          <TableRow>
            <TableCell colSpan={totalCols}>
              {loading ? (
                skeleton ? (
                  Array.from({ length: skeletonRowCount }).map((_, index) => (
                    <div key={index}>{skeleton()}</div>
                  ))
                ) : (
                  <div className="mx-auto w-fit py-10">
                    <Skeleton className="h-20 w-20" />
                  </div>
                )
              ) : (
                emptyText && (
                  <Empty className="border-none py-10">
                    <EmptyHeader>
                      <EmptyMedia variant="icon">
                        <Inbox />
                      </EmptyMedia>
                      <EmptyTitle className="fs-sm">{emptyText}</EmptyTitle>
                    </EmptyHeader>
                  </Empty>
                )
              )}
            </TableCell>
          </TableRow>
        ) : (
          data.map((item, index) => (
            <TableRow key={getRowKey(item, index)} className={rowClassName?.(item, index)}>
              {renderRow(item, index)}
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
