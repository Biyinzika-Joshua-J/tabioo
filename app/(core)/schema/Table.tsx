'use client';
import { Button } from '@/components/ui/button';
import React, { useState } from 'react';
import { NodeProps, Handle, Position } from 'reactflow';
import AddFieldDialog from './AddFieldDialog';
import { useAppSelector, useAppDispatch } from '@/lib/state/hooks';
import {
  updateTableName,
  updateFieldName,
  updateFieldType,
  addRow,
  deleteTable,
  deleteRow
} from '@/lib/state/features/tablesSlice';
import { ProviderState } from '@/lib/state/types';
import Editable from '@/components/inputs/InlineEditableInput';
import Menu from '@/components/context-menu/ContextMenu';
import FieldTypeChangeDialog from './FieldTypeChangeDialog';
import FieldTypeContextMenu from './FieldTypeContextMenu';
import {
  updateTableName as changeTableName,
  updateRowFieldName,
  deleteTable as deleteTableFromDB
} from '@/actions/schema/table';
import { useSearchParams } from 'next/navigation';

interface Props {
  name: string;
  id: string;
  rows: {
    field: string;
    type: string;
    rowId: string;
    sourceId: string;
    targetId: string;
    hasSourceHandle: boolean;
    hasTargetHandle: boolean;
  }[];
}

const Table = ({ data: { name, rows, id } }: NodeProps<Props>) => {
  const searchParams = useSearchParams();
  const schemaId = searchParams.get('id') ?? '';

  // @ts-ignore
  const { tables } = useAppSelector<ProviderState>((state) => state.tables);

  const currentTable = tables.find((table: any) => table.id === id);

  const currentTableRows = currentTable?.data?.rows?.length;

  // @ts-ignore
  const shared: any = useAppSelector<ProviderState>((state) => state.shared);

  // console.log(shared);

  const dispatch = useAppDispatch();

  const changeTableNameHandler = (id: string, newName: string) => {
    dispatch(updateTableName({ newName, id }));
    if (schemaId) {
      changeTableName(id, newName);
    }
  };

  const changeTableFieldNameHandler = (rowId: string, newFieldName: string) => {
    const tableId = id;
    dispatch(updateFieldName({ newFieldName, rowId, tableId }));
    if (schemaId) {
      updateRowFieldName(rowId, newFieldName);
    }
  };

  const tableContextMenu = [
    {
      value: 'Delete Table',
      method: () => {
        dispatch(deleteTable({ tableId: id }));
        if (schemaId) {
          deleteTableFromDB(id, tables.length, schemaId);
        }
      }
    }
  ];

  return (
    <div
      className=" bg-white min-w-52"
      draggable
      onDragStart={() => console.log('I have been draged')}
    >
      {shared.canEdit && (
        <Menu menuItems={tableContextMenu}>
          <div className="bg-[#ddd] flex justify-center bg-primary text-accent py-2 px-4 text-center border-black border-t-[1px] border-l-[1px] border-r-[1px]">
            <Editable
              initialText={name}
              saveFunc={(text: string) => changeTableNameHandler(id, text)}
              textStyles={'font-bold cursor-text text-xl'}
              inputStyles="bg-primary text-center text-xl"
            />
          </div>
        </Menu>
      )}
      {shared.canEdit === false && (
        <div className="bg-primary text-accent font-bold text-xl  py-2 px-4 text-center border-black border-t-[1px] border-l-[1px] border-r-[1px]">
          {name}
        </div>
      )}

      {!shared.shared && (
        <Menu menuItems={tableContextMenu}>
          <div className="bg-primary text-accent flex justify-center  py-2 px-4 text-center border-black border-t-[1px] border-l-[1px] border-r-[1px]">
            <Editable
              initialText={name}
              saveFunc={(text: string) => changeTableNameHandler(id, text)}
              textStyles={'font-bold cursor-text text-xl'}
              inputStyles="bg-primary text-center text-xl"
            />
          </div>
        </Menu>
      )}
      <div className="">
        <table className="min-w-52 w-full">
          {/* <Handle type="target" position={Position.Right} style={{ background: '#A9A9A9' }} /> */}
          <thead className="border-black border-[1px]">
            <tr>
              <th className="border-black border-r-[1px] text-left px-4 py-[4px]">Field</th>
              <th className="text-left px-4 py-[4px]">Type</th>
            </tr>
          </thead>
          <tbody className="w-full">
            {rows.map((row, idx) => (
              <tr className="border-black  border-[1px]" key={`${row.rowId}`}>
                <td className="relative font-medium px-4 py-[4px] border-black border-r-[1px] ">
                  {shared.canEdit && (
                    <Editable
                      initialText={row.field}
                      saveFunc={(text: string) => changeTableFieldNameHandler(row.rowId, text)}
                      textStyles={'font-medium cursor-text text-lg'}
                      inputStyles="bg-primary text-left text-lg"
                    />
                  )}
                  {shared.canEdit === false && (
                    <span className="text-lg text-left">{row.field}</span>
                  )}

                  {!shared.shared && (
                    <Editable
                      initialText={row.field}
                      saveFunc={(text: string) => changeTableFieldNameHandler(row.rowId, text)}
                      textStyles={'font-medium cursor-text text-lg'}
                      inputStyles="text-left text-lg"
                    />
                  )}

                  {row.hasSourceHandle && (
                    <Handle
                      type="source"
                      position={Position.Left}
                      style={{ display: 'block', background: '#000' }}
                      id={`${row.sourceId}`}
                    />
                  )}
                </td>
                <td className=" font-medium relative">
                  {shared.canEdit && (
                    <FieldTypeContextMenu
                      classes="px-4 text-lg"
                      tableId={id}
                      rowIdx={idx}
                      rowId={row.rowId}
                      name={name}
                      currentTableRows={currentTableRows}
                    >
                      {row.type}
                    </FieldTypeContextMenu>
                  )}
                  {shared.canEdit === false && <span className="px-4 text-lg">{row.type}</span>}

                  {!shared.shared && (
                    <FieldTypeContextMenu
                      classes="px-4"
                      tableId={id}
                      rowIdx={idx}
                      rowId={row.rowId}
                      name={name}
                      currentTableRows={currentTableRows}
                    >
                      {row.type}
                    </FieldTypeContextMenu>
                  )}

                  {row.hasTargetHandle && (
                    <Handle
                      type="target"
                      position={Position.Right}
                      style={{ display: 'block', background: '#000' }}
                      id={`${row.targetId}`}
                    />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {shared.canEdit && <AddFieldDialog tableId={id} currentTableRows={currentTableRows} />}
        {!shared.shared && <AddFieldDialog tableId={id} currentTableRows={currentTableRows} />}
      </div>
    </div>
  );
};

export default Table;
