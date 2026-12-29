export function LoadingSkeleton({ className = "h-6 w-full" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-[6px] bg-[#E8EEF6] ${className}`}
      aria-hidden="true"
    />
  );
}

export function CourseCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-[12px] border border-[#DFE6EF] bg-white">
      <LoadingSkeleton className="aspect-[16/9] w-full rounded-none" />
      <div className="p-6 space-y-3">
        <LoadingSkeleton className="h-4 w-24" />
        <LoadingSkeleton className="h-6 w-4/5" />
        <LoadingSkeleton className="h-4 w-full" />
        <LoadingSkeleton className="h-4 w-2/3" />
        <LoadingSkeleton className="h-10 w-full mt-4" />
      </div>
    </div>
  );
}

