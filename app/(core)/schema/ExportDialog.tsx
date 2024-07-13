import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useAppDispatch } from '@/lib/state/hooks';
import { addTable } from '@/lib/state/features/tablesSlice';
import SQLCodePane from './SQLCodePane';

const ExportDialog = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);

  const dispatch = useAppDispatch();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button className="rounded-full">{children}</Button>
      </DialogTrigger>
      <DialogContent className="h-[80%] flex flex-col">
        <DialogHeader className="">
          <DialogTitle>Export schema</DialogTitle>
          <div className="w-full max-h-[350px] rounded-md p-2 ">
            <SQLCodePane />
          </div>
        </DialogHeader>
        <DialogFooter>
          <Button
            className="w-full"
            onClick={() => {
              alert('saved');
              setOpen(false);
            }}
          >
            Copy
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ExportDialog;
