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

const ExportDialog = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);

  const dispatch = useAppDispatch();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button className="rounded-full">{children}</Button>
      </DialogTrigger>
      <DialogContent className="h-[80%] flex flex-col">
        <DialogHeader className="flex-1">
          <DialogTitle>Export schema</DialogTitle>
          <div className="">sql statements</div>
        </DialogHeader>
        <DialogFooter>
          <Button
            className="w-full"
            onClick={() => {
              alert('saved');
              setOpen(false);
            }}
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ExportDialog;
