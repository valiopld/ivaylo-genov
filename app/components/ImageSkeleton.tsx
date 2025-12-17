export default function ImageSkeleton() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-slate-200 dark:bg-slate-700 animate-pulse">
      <div className="w-16 h-16 border-4 border-slate-400 dark:border-slate-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}
