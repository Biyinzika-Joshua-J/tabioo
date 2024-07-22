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
  setTargetTableContents: (contents: any) => void;
  tableId: string;
}

const TableFieldSelector = ({ tableId, setTargetTableContents }: Props) => {
  // @ts-ignore
  const { tables } = useAppSelector<ProviderState>((state) => state.tables);

  const fieldSelectedHandler = (value: string) => {
    const [targetTableId, targetFieldId, targetTableName, targetRowId] = value.split(',');
    const table = tables.find((table: any) => table.id === targetTableId);
    // const row = table.data.rows.find((table: any) => table.targetId === targetFieldId);
    const result = {
      targetTableId,
      targetFieldId,
      targetTableName,
      targetRowId
    };
    // console.log(row)
    setTargetTableContents(result);
  };
  return (
    <Select onValueChange={fieldSelectedHandler}>
      <SelectTrigger className="w-full focus:ring-0 no-focus">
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
                  <SelectItem
                    key={`key-${idx}`}
                    value={`${table.id},${row.targetId},${table.data.name},${row.rowId}`}
                  >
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
