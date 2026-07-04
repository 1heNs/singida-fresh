import { Minus, Plus } from "lucide-react";

export function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 999,
}: {
  quantity: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <div className="inline-flex items-center rounded-full border border-green-900/15 bg-white">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, quantity - 1))}
        className="flex h-9 w-9 items-center justify-center rounded-full text-green-900 hover:bg-green-100 disabled:opacity-30"
        disabled={quantity <= min}
      >
        <Minus size={15} />
      </button>
      <span className="w-9 text-center text-sm font-bold tabular-nums">{quantity}</span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(max, quantity + 1))}
        className="flex h-9 w-9 items-center justify-center rounded-full text-green-900 hover:bg-green-100 disabled:opacity-30"
        disabled={quantity >= max}
      >
        <Plus size={15} />
      </button>
    </div>
  );
}
