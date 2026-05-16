import { Skeleton } from "../ui/Skeleton";

const RepositoriesSkeleton = () => (
  <div className="flex w-full flex-wrap justify-center">
    {Array.from({ length: 8 }).map((_, index) => (
      <div key={index} className="m-2.5 w-full max-w-full sm:max-w-[350px]">
        <Skeleton aria-label="Loading repository" className="h-[200px] w-full" />
      </div>
    ))}
  </div>
);

export default RepositoriesSkeleton;
