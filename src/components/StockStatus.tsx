// Plain stock label: green "In stock" or red "Out of stock" text with a small dot.
// `temporary` says "Temporarily out of stock" (product page) so customers know it's coming back.
export default function StockStatus({ inStock, temporary = false, className = "" }: { inStock: boolean; temporary?: boolean; className?: string }) {
  return (
    <p className={`uppercase flex items-center gap-1.5 text-[10px] font-semibold ${inStock ? "text-green-700" : "text-red-600"} ${className}`}>
      <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${inStock ? "bg-green-600" : "bg-red-600"}`} />
      {inStock ? "In stock" : temporary ? "Temporarily out of stock" : "Out of stock"}
    </p>
  );
}
