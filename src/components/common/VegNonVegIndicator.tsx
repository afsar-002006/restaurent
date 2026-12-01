interface VegNonVegIndicatorProps {
  isVeg: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function VegNonVegIndicator({
  isVeg,
  className = '',
  size = 'md'
}: VegNonVegIndicatorProps) {
  const sizeMap = {
    sm: { box: 'w-3.5 h-3.5 p-[2px]', dot: 'w-1.5 h-1.5' },
    md: { box: 'w-4 h-4 p-[2.5px]', dot: 'w-2 h-2' },
    lg: { box: 'w-5 h-5 p-[3px]', dot: 'w-2.5 h-2.5' }
  };

  const { box, dot } = sizeMap[size];

  return (
    <div
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex items-center justify-center border rounded-[2px] shrink-0 ${box} ${
        isVeg
          ? 'border-emerald-500 bg-emerald-950/20'
          : 'border-red-600 bg-red-950/20'
      } ${className}`}
    >
      <div
        className={`rounded-full ${dot} ${
          isVeg ? 'bg-emerald-500' : 'bg-red-600'
        }`}
      />
    </div>
  );
}
