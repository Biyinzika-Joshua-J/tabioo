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
import { Input } from '@/components/ui/input';

const AddTableDialog = ({ children }: { children: React.ReactNode }) => {
  const [tableName, setTableName] = useState('');

  const [open, setOpen] = useState(false);

  const dispatch = useAppDispatch();

  const createNewTable = (name: string) => {
    dispatch(addTable({ name, position: { x: 0, y: 0 } }));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button className="rounded-full">{children}</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create table</DialogTitle>
          <div className="">
            <div className="my-6">
              <Input
                placeholder="Table name"
                value={tableName}
                onChange={(e) => {
                  setTableName(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    // submit
                    setOpen(false);
                    setTableName('');
                    createNewTable(tableName);
                  }
                }}
              />
            </div>
          </div>
        </DialogHeader>
        <DialogFooter>
          <Button
            className="w-full"
            onClick={() => {
              setOpen(false);
              setTableName('');
              createNewTable(tableName);
            }}
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddTableDialog;
