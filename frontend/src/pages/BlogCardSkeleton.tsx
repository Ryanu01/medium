export const BlogCardSkeleton = () => {
    return (
    <div className="px-6 py-10 flex justify-center">
      <div className="max-w-2xl w-full animate-pulse">
        
        <div className="h-4 w-32 bg-slate-300 rounded"></div>

        <div className="mt-3 h-10 w-3/4 bg-slate-300 rounded"></div>

        <div className="mt-4 space-y-2">
          <div className="h-4 w-full bg-slate-200 rounded"></div>
          <div className="h-4 w-full bg-slate-200 rounded"></div>
          <div className="h-4 w-5/6 bg-slate-200 rounded"></div>
        </div>

      </div>
    </div>
  );
}