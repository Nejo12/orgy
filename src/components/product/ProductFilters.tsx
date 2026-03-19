"use client";

import { useEffect, useMemo, useState } from "react";
import { X, SlidersHorizontal } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Input } from "@/components/ui";
import { SIZES, COLORS } from "@/lib/constants";

interface ProductFiltersProps {
  onFilterChange?: (filters: FilterState) => void;
  categories?: Array<{ id: string; name: string }>;
}

export interface FilterState {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sizes?: string[];
  colors?: string[];
  inStock?: boolean;
  onSale?: boolean;
}

export default function ProductFilters({ onFilterChange, categories }: ProductFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({});

  const router = useRouter();
  const searchParams = useSearchParams();

  const validSizes = useMemo(() => new Set<string>(SIZES.clothing), []);
  const validColors = useMemo(() => new Set<string>(COLORS.map((c) => c.name)), []);

  const sanitizeNumber = (raw: string | null): number | undefined => {
    if (!raw) return undefined;
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return undefined;
    return parsed;
  };

  // Sync initial filter state from URL query params.
  useEffect(() => {
    const next: FilterState = {};

    const category = searchParams.get("category");
    if (category) next.category = category;

    const minPrice = sanitizeNumber(searchParams.get("minPrice"));
    if (minPrice !== undefined) next.minPrice = minPrice;

    const maxPrice = sanitizeNumber(searchParams.get("maxPrice"));
    if (maxPrice !== undefined) next.maxPrice = maxPrice;

    const sizesParam = searchParams.get("sizes");
    if (sizesParam) {
      const selectedSizes = sizesParam
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .filter((s) => validSizes.has(s));

      if (selectedSizes.length > 0) next.sizes = selectedSizes;
    }

    const colorsParam = searchParams.get("colors");
    if (colorsParam) {
      const selectedColors = colorsParam
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean)
        .filter((c) => validColors.has(c));

      if (selectedColors.length > 0) next.colors = selectedColors;
    }

    if (searchParams.get("inStock") === "true") next.inStock = true;
    if (searchParams.get("onSale") === "true") next.onSale = true;

    setFilters(next);
    onFilterChange?.(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.toString()]);

  const pushFiltersToUrl = (nextFilters: FilterState) => {
    const params = new URLSearchParams(searchParams.toString());

    if (nextFilters.category) {
      params.set("category", nextFilters.category);
    } else {
      params.delete("category");
    }

    if (nextFilters.minPrice !== undefined) {
      params.set("minPrice", String(nextFilters.minPrice));
    } else {
      params.delete("minPrice");
    }

    if (nextFilters.maxPrice !== undefined) {
      params.set("maxPrice", String(nextFilters.maxPrice));
    } else {
      params.delete("maxPrice");
    }

    if (nextFilters.sizes && nextFilters.sizes.length > 0) {
      params.set("sizes", nextFilters.sizes.join(","));
    } else {
      params.delete("sizes");
    }

    if (nextFilters.colors && nextFilters.colors.length > 0) {
      params.set("colors", nextFilters.colors.join(","));
    } else {
      params.delete("colors");
    }

    if (nextFilters.inStock) {
      params.set("inStock", "true");
    } else {
      params.delete("inStock");
    }

    if (nextFilters.onSale) {
      params.set("onSale", "true");
    } else {
      params.delete("onSale");
    }

    const queryString = params.toString();
    router.push(queryString ? `/produkte?${queryString}` : "/produkte");
  };

  const handleFilterChange = <K extends keyof FilterState>(key: K, value: FilterState[K]): void => {
    const newFilters: FilterState = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
    pushFiltersToUrl(newFilters);
  };

  const handleSizeToggle = (size: string) => {
    const currentSizes = filters.sizes || [];
    const newSizes = currentSizes.includes(size)
      ? currentSizes.filter((s) => s !== size)
      : [...currentSizes, size];
    handleFilterChange("sizes", newSizes.length > 0 ? newSizes : undefined);
  };

  const handleColorToggle = (color: string) => {
    const currentColors = filters.colors || [];
    const newColors = currentColors.includes(color)
      ? currentColors.filter((c) => c !== color)
      : [...currentColors, color];
    handleFilterChange("colors", newColors.length > 0 ? newColors : undefined);
  };

  const clearFilters = () => {
    const next: FilterState = {};
    setFilters(next);
    onFilterChange?.(next);
    pushFiltersToUrl(next);
  };

  const activeFilterCount = Object.keys(filters).filter(
    (key) => filters[key as keyof FilterState] !== undefined
  ).length;

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="mb-4 lg:hidden">
        <Button variant="secondary" onClick={() => setIsOpen(!isOpen)} className="relative w-full">
          <SlidersHorizontal size={20} className="mr-2" />
          Filter
          {activeFilterCount > 0 && (
            <span className="bg-street-red absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full text-xs text-white">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </div>

      {/* Desktop Sidebar / Mobile Drawer */}
      <div
        className={`bg-concrete-900 border-concrete-800 fixed inset-y-0 left-0 z-50 w-80 overflow-y-auto border-r p-6 transition-transform duration-300 lg:static lg:w-auto lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-bebas text-street-white text-2xl uppercase">Filter</h3>
          <div className="flex items-center gap-2">
            {activeFilterCount > 0 && (
              <button
                onClick={clearFilters}
                className="text-concrete-400 hover:text-street-red text-sm"
              >
                Zurücksetzen
              </button>
            )}
            <button onClick={() => setIsOpen(false)} className="text-concrete-400 lg:hidden">
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Categories */}
        {categories && categories.length > 0 && (
          <div className="mb-6">
            <h4 className="text-street-white mb-3 text-sm font-bold uppercase">Kategorie</h4>
            <div className="space-y-2">
              {categories.map((category) => (
                <label key={category.id} className="flex cursor-pointer items-center">
                  <input
                    type="radio"
                    name="category"
                    checked={filters.category === category.id}
                    onChange={() =>
                      handleFilterChange(
                        "category",
                        filters.category === category.id ? undefined : category.id
                      )
                    }
                    className="mr-2"
                  />
                  <span className="text-concrete-300">{category.name}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Price Range */}
        <div className="mb-6">
          <h4 className="text-street-white mb-3 text-sm font-bold uppercase">Preis</h4>
          <div className="flex gap-2">
            <Input
              type="number"
              placeholder="Min"
              value={filters.minPrice || ""}
              onChange={(e) =>
                handleFilterChange("minPrice", e.target.value ? Number(e.target.value) : undefined)
              }
              className="w-full"
            />
            <Input
              type="number"
              placeholder="Max"
              value={filters.maxPrice || ""}
              onChange={(e) =>
                handleFilterChange("maxPrice", e.target.value ? Number(e.target.value) : undefined)
              }
              className="w-full"
            />
          </div>
        </div>

        {/* Sizes */}
        <div className="mb-6">
          <h4 className="text-street-white mb-3 text-sm font-bold uppercase">Größe</h4>
          <div className="flex flex-wrap gap-2">
            {SIZES.clothing.map((size) => (
              <button
                key={size}
                onClick={() => handleSizeToggle(size)}
                className={`border-2 px-3 py-2 text-sm font-semibold transition-colors ${
                  filters.sizes?.includes(size)
                    ? "border-street-red bg-street-red text-street-white"
                    : "border-concrete-700 text-concrete-300 hover:border-street-red"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Colors */}
        <div className="mb-6">
          <h4 className="text-street-white mb-3 text-sm font-bold uppercase">Farbe</h4>
          <div className="flex flex-wrap gap-2">
            {COLORS.map((color) => (
              <button
                key={color.name}
                onClick={() => handleColorToggle(color.name)}
                className={`border-2 px-3 py-2 text-xs font-semibold transition-colors ${
                  filters.colors?.includes(color.name)
                    ? "border-street-red bg-street-red text-street-white"
                    : "border-concrete-700 text-concrete-300 hover:border-street-red"
                }`}
                title={color.name}
              >
                {color.name}
              </button>
            ))}
          </div>
        </div>

        {/* Checkboxes */}
        <div className="space-y-3">
          <label className="flex cursor-pointer items-center">
            <input
              type="checkbox"
              checked={filters.inStock || false}
              onChange={(e) => handleFilterChange("inStock", e.target.checked || undefined)}
              className="mr-2"
            />
            <span className="text-concrete-300">Nur verfügbare</span>
          </label>
          <label className="flex cursor-pointer items-center">
            <input
              type="checkbox"
              checked={filters.onSale || false}
              onChange={(e) => handleFilterChange("onSale", e.target.checked || undefined)}
              className="mr-2"
            />
            <span className="text-concrete-300">Im Angebot</span>
          </label>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="bg-street-black/80 fixed inset-0 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
