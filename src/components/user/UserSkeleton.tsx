import { Skeleton } from "../ui/Skeleton";

const UserSkeleton = () => (
  <div className="flex w-full max-w-[500px] flex-col items-center justify-center p-1.5">
    <Skeleton
      circle
      aria-label="Loading avatar"
      className="mb-6 h-[150px] w-[150px]"
    />
    <Skeleton aria-label="Loading name" className="my-2.5 h-[60px] w-full" />
    <Skeleton aria-label="Loading info" className="my-2.5 h-[60px] w-full" />
    <Skeleton aria-label="Loading info" className="my-2.5 h-[60px] w-full" />
    <Skeleton aria-label="Loading info" className="my-2.5 h-[60px] w-full" />
  </div>
);

export default UserSkeleton;
