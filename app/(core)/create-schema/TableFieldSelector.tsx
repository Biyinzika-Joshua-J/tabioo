import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel
} from '@/components/ui/select';
import { relationalDatabaseFieldTypes } from '@/data/field-types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAppSelector } from '@/lib/state/hooks';
import { ProviderState } from '@/lib/state/types';

interface Props {
  setFieldType: (type: string) => void;
  tableId: string;
}

const TableFieldSelector = ({ tableId, setFieldType }: Props) => {
  // @ts-ignore
  const { tables } = useAppSelector<ProviderState>((state) => state.tables);
  return (
    <Select onValueChange={(value) => setFieldType(value)}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select Table to reference" />
      </SelectTrigger>
      <SelectContent position="item-aligned">
        <ScrollArea className="h-72">
          {tables
            .filter((table: any) => table.id !== tableId)
            .map((table: any, idx: number) => (
              <SelectGroup key={`key-${idx}`}>
                <SelectLabel>{table.data.name} Table</SelectLabel>
                {table.data.rows.map((row: any, idx: number) => (
                  <SelectItem key={`key-${idx}`} value={row.targetId}>
                    {row.field}
                  </SelectItem>
                ))}
              </SelectGroup>
            ))}
        </ScrollArea>
      </SelectContent>
    </Select>
  );
};

export default TableFieldSelector;
