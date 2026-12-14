export function Skeleton({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={`animate-pulse bg-[var(--line)] ${className}`}
      aria-hidden
    />
  );
}

export function AuthButtonSkeleton() {
  return <Skeleton className="h-8 w-[4.5rem] rounded" />;
}