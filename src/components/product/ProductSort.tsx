"use client";

import { ProductSortOption } from "@/types";
import { ArrowUpDown } from "lucide-react";

interface ProductSortProps {
  value: ProductSortOption;
  onChange: (value: ProductSortOption) => void;
}

const sortOptions: Array<{ value: ProductSortOption; label: string }> = [
  { value: "newest", label: "Neueste zuerst" },
  { value: "price-asc", label: "Preis: Niedrig bis Hoch" },
  { value: "price-desc", label: "Preis: Hoch bis Niedrig" },
  { value: "name-asc", label: "Name: A-Z" },
  { value: "name-desc", label: "Name: Z-A" },
  { value: "bestseller", label: "Bestseller" },
];

export default function ProductSort({ value, onChange }: ProductSortProps) {
  return (
    <div className="flex items-center gap-2">
      <ArrowUpDown size={20} className="text-concrete-400" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as ProductSortOption)}
        className="bg-concrete-900 border-concrete-700 text-street-white focus:border-street-red border px-4 py-2 focus:outline-none"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
