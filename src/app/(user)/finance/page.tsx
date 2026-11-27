"use client";
import dynamic from "next/dynamic";

const FinanceFeature = dynamic(() => import("@/features/finance/components/pages/finance-feature"), {
  ssr: false,
});

export default function FinancePage() {
  return <FinanceFeature />;
}
