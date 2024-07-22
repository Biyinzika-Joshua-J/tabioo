import React from 'react';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';

const LoadingSchema = () => {
  return (
    <ScrollArea>
      <div className="max-w-6xl mx-auto h-screen flex flex-col">
        <div className="flex justify-center mt-10">
          <Skeleton className="w-1/2 h-[50px] rounded-xl" />
        </div>

        <div className="h-full flex flex-wrap justify-center my-10 gap-5">
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
          <Skeleton className="w-[300px] h-[200px] rounded-xl" />
        </div>
      </div>
    </ScrollArea>
  );
};

export default LoadingSchema;
