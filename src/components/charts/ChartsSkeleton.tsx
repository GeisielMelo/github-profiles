import { Skeleton } from "../ui/Skeleton";

const ChartsSkeleton = () => (
  <div className="flex w-full max-w-[800px] flex-col items-center justify-center p-5">
    <div className="flex w-full max-w-[700px] flex-wrap items-center justify-center gap-5">
      <div className="w-full max-w-full md:max-w-[340px]">
        <Skeleton aria-label="Loading chart" className="h-[400px] w-full" />
      </div>
      <div className="w-full max-w-full md:max-w-[340px]">
        <Skeleton aria-label="Loading chart" className="h-[400px] w-full" />
      </div>
    </div>
    <div className="my-5 w-full max-w-[700px]">
      <Skeleton aria-label="Loading chart" className="h-[400px] w-full" />
    </div>
  </div>
);

export default ChartsSkeleton;
