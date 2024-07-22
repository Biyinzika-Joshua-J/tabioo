'use client';
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import { useAppSelector, useAppDispatch } from '@/lib/state/hooks';
import {
  addRow,
  updateFieldType,
  updateRowSourceAndTarget
} from '@/lib/state/features/tablesSlice';
import FieldTypeSelector from './FieldTypeSelector';
import { Button } from '@/components/ui/button';
import { EdgeTExtended, ProviderState } from '@/lib/state/types';
import TableFieldSelector from './TableFieldSelector';
import { v4 as uuidv4 } from 'uuid';
import { addTableEdge } from '@/lib/state/features/edgesSlice';
import { addEdge } from '@/actions/schema/edge';
import { useSearchParams } from 'next/navigation';
import { addFERowToTable, addRowToTable } from '@/actions/schema/table';
// import { updateTableRow } from '@/lib/state/features/edgesSlice';

interface Props {
  tableId: string;
  rowId: string;
  currentTableRows: number;
}

const AddForeignKeyDialog = ({ tableId, rowId, currentTableRows }: Props) => {
  const searchParams = useSearchParams();
  const schemaId = searchParams.get('id') ?? '';

  const [targetTableContents, setTargetTableContents] = useState({
    targetTableId: null,
    targetFieldId: null,
    targetTableName: null,
    targetRowId: null
  });
  const [open, setOpen] = useState(false);

  // @ts-ignore
  // const { tables } = useAppSelector<ProviderState>((state) => state.tables);

  /*
      - unique id of the edge // - will be, sourcetableid-targettableid
      - source - id of the current table
      - sourceHandle - id of the field source handle from which the edge is coming
      - target - id of the target table
      - targetHandle - id of the field the edge will terminate at
      - type - const (smoothstep)
  */

  const dispatch = useAppDispatch();

  const addForeignKeyHandler = () => {
    if (targetTableContents) {
      // add edge here
      const edge: EdgeTExtended = {
        id: uuidv4(),
        source: tableId,
        sourceHandle: '',
        target: '',
        targetHandle: '',
        type: 'smoothstep'
      };

      edge.target = targetTableContents.targetTableId!;
      edge.targetHandle = targetTableContents.targetFieldId!;
      const targetTableName = targetTableContents.targetTableName!;

      // add new row in the source table
      const newRow = {
        field: `${targetTableName}_id`,
        type: 'INT',
        rowId: uuidv4(),
        sourceId: `source-${uuidv4()}`,
        targetId: `target-${uuidv4()}`,
        hasSourceHandle: true,
        hasTargetHandle: false,
        rowNumber: currentTableRows + 1
      };
      dispatch(addRow({ tableId, newRow }));

      edge.sourceHandle = newRow.sourceId;

      // add edge to state
      dispatch(addTableEdge({ edge }));
      // TODO: Edit row target attributes
      dispatch(
        updateRowSourceAndTarget({
          source: tableId,
          target: targetTableContents.targetTableId!,
          sourceRowId: newRow.sourceId,
          targetRowId: targetTableContents.targetRowId!
        })
      );

      if (schemaId) {
        // addRowToTable(tableId, newRow)
        addFERowToTable(tableId, newRow, targetTableContents.targetRowId!);
        addEdge(edge, schemaId, tableId, newRow.rowId);

        // update edge rows
        // - need access to the source row and target row
        // - change both source and target values to true
        // - Note: when a row is deleted, ensure we update the values
        // do the updates on both the client and server
      }
    }
  };

  /*
    algo:
    - fetch all the tables we have in memory - done
    -- from each table, get fields (name & id) with the target ids of all fields in the table
    --- default target is the id field

    when user creates fk:
    - Create a new field in the current table.
    --- by default, the field name is in the form tablename_id
    --- link the newly created field to the primary field of the table the user selected
  */

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="px-2 py-2 relative flex cursor-pointer select-none items-center rounded-sm  text-sm outline-none hover:bg-accent focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 w-full">
        Add Foreign Key
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add foreign key</DialogTitle>
          <div className="">
            <div className="my-4">
              <TableFieldSelector
                tableId={tableId}
                setTargetTableContents={(contents: any) => setTargetTableContents(contents)}
              />
            </div>
          </div>
        </DialogHeader>
        <DialogFooter>
          <Button
            disabled={targetTableContents.targetTableId === null && true}
            className="w-full"
            onClick={() => {
              setOpen(false);
              addForeignKeyHandler();
            }}
          >
            Add foreign key
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddForeignKeyDialog;
