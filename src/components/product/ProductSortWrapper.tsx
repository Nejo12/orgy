"use client";

import { useRouter, useSearchParams } from "next/navigation";
import ProductSort from "./ProductSort";
import { ProductSortOption } from "@/types";

interface ProductSortWrapperProps {
  currentSort: ProductSortOption;
}

export default function ProductSortWrapper({ currentSort }: ProductSortWrapperProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSortChange = (newSort: ProductSortOption) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", newSort);
    router.push(`/produkte?${params.toString()}`);
  };

  return <ProductSort value={currentSort} onChange={handleSortChange} />;
}
