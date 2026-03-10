"use client";

import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (quantity: number) => void;
  max?: number;
  min?: number;
}

export default function QuantitySelector({
  quantity,
  onChange,
  max = 99,
  min = 1,
}: QuantitySelectorProps) {
  const handleDecrease = () => {
    if (quantity > min) {
      onChange(quantity - 1);
    }
  };

  const handleIncrease = () => {
    if (quantity < max) {
      onChange(quantity + 1);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value >= min && value <= max) {
      onChange(value);
    }
  };

  return (
    <div>
      <label className="text-street-white mb-3 block text-sm font-bold uppercase">Anzahl</label>
      <div className="border-concrete-700 flex w-fit items-center border-2">
        <button
          onClick={handleDecrease}
          disabled={quantity <= min}
          className="hover:bg-concrete-800 p-3 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Menge verringern"
        >
          <Minus size={20} className="text-street-white" />
        </button>

        <input
          type="number"
          value={quantity}
          onChange={handleInputChange}
          min={min}
          max={max}
          className="text-street-white w-16 [appearance:textfield] bg-transparent text-center text-lg font-bold focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />

        <button
          onClick={handleIncrease}
          disabled={quantity >= max}
          className="hover:bg-concrete-800 p-3 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Menge erhöhen"
        >
          <Plus size={20} className="text-street-white" />
        </button>
      </div>

      {max < 10 && <p className="text-street-yellow mt-2 text-xs">Maximal {max} verfügbar</p>}
    </div>
  );
}
