type Props = {
  children: React.ReactNode;
  offset?: number;
  className?: string;
};

export default function Parallax({ children, className = "" }: Props) {
  return <div className={className}>{children}</div>;
}
