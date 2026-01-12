export const ViewBlogSkeleton = () => {
  return (
    <div className="pt-15 animate-pulse">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        
        <div className="lg:col-span-8">
          <div className="h-max p-10 flex flex-col justify-center">
            <div className="flex flex-col justify-center">

              <div className="h-14 w-3/4 bg-slate-200 rounded-lg" />

              <div className="pt-10 space-y-4">
                <div className="h-4 bg-slate-200 rounded w-full" />
                <div className="h-4 bg-slate-200 rounded w-11/12" />
                <div className="h-4 bg-slate-200 rounded w-10/12" />
                <div className="h-4 bg-slate-200 rounded w-full" />
                <div className="h-4 bg-slate-200 rounded w-9/12" />
              </div>

            </div>
          </div>
        </div>

        <div className="pl-10 pt-45 hidden lg:block lg:col-span-4">
          <div className="h-4 w-20 bg-slate-200 rounded" />

          <div className="pt-5 pl-5">
            <div className="h-8 w-40 bg-slate-200 rounded-lg" />
          </div>
        </div>

      </div>
    </div>
  );
};
