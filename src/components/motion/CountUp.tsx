interface CountUpProps {
  to: number;
  from?: number;
  direction?: 'up' | 'down';
  delay?: number;
  duration?: number;
  className?: string;
  startWhen?: boolean;
  separator?: string;
  onStart?: () => void;
  onEnd?: () => void;
}

// Animation disabled for performance — renders the final value directly.
export default function CountUp({
  to,
  from = 0,
  className = '',
  separator = ''
}: CountUpProps) {
  const getDecimalPlaces = (num: number): number => {
    const str = num.toString();
    if (str.includes('.')) {
      const decimals = str.split('.')[1];
      if (parseInt(decimals) !== 0) {
        return decimals.length;
      }
    }
    return 0;
  };

  const maxDecimals = Math.max(getDecimalPlaces(from), getDecimalPlaces(to));
  const hasDecimals = maxDecimals > 0;

  const options: Intl.NumberFormatOptions = {
    useGrouping: !!separator,
    minimumFractionDigits: hasDecimals ? maxDecimals : 0,
    maximumFractionDigits: hasDecimals ? maxDecimals : 0
  };

  const formattedNumber = Intl.NumberFormat('en-US', options).format(to);
  const value = separator ? formattedNumber.replace(/,/g, separator) : formattedNumber;

  return <span className={className}>{value}</span>;
}
