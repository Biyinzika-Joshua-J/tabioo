import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Card } from '../ui/card';

const SchemaCardSkeleton = () => {
  return (
    <Card>
      <div className="p-4">
        <div className="w-full">
          <div className="flex flex-row items-center justify-between mb-4">
            <div>
              <Skeleton className="w-[300px] h-[20px] rounded-xl" />
            </div>
            <div className="flex flex-row items-center space-x-2">
              <div>
                <div>
                  <Skeleton className="w-[150px] h-[20px] rounded-xl" />
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="space-y-2">
              <Skeleton className="w-full h-[20px] rounded-xl" />
              <Skeleton className="w-full h-[20px] rounded-xl" />
              <Skeleton className="w-1/2 h-[20px] rounded-xl" />
            </div>
          </div>
          <div>
            <div className="flex flex-row items-center space-x-2 mt-4">
              <div className="flex flex-row items-center space-x-2">
                <Skeleton className="w-[50px] h-[40px] rounded-xl" />
                <Skeleton className="w-[50px] h-[40px] rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default SchemaCardSkeleton;
