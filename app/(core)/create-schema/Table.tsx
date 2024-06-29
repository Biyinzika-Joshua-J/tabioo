import { Button } from '@/components/ui/button';
import React from 'react';
import { NodeProps, Handle, Position } from 'reactflow';
import AddFieldDialog from './AddFieldDialog';
import { useAppSelector, useAppDispatch } from '@/lib/state/hooks';
import {
  updateTableName,
  updateFieldName,
  updateFieldType,
  addRow
} from '@/lib/state/features/tablesSlice';
import { ProviderState } from '@/lib/state/types';
import InlineEditableInput from '@/components/inputs/InlineEditableInput';
import Editable from '@/components/inputs/InlineEditableInput';

const Table = ({
  data: { name, rows, id }
}: NodeProps<{ name: string; rows: { field: string; type: string }[]; id: string }>) => {
  const dispatch = useAppDispatch();

  const changeTableNameHandler = (id: string, newName: string) => {
    dispatch(updateTableName({ newName, id }));
  };

  const changeTableFieldNameHandler = (rowIdx: number, newFieldName: string) => {
    const tableId = id;
    dispatch(updateFieldName({ newFieldName, rowIdx, tableId }));
  };

  const addRowToTable = (tableId: string, newRow: { field: string; type: string }) => {
    dispatch(addRow({ tableId, newRow }));
  };

  const changeTableFieldTypeHandler = () => {
    // ...
  };

  return (
    <div className=" bg-white min-w-52">
      <div className="bg-[#ddd]  py-2 px-4 text-center border-black border-t-[1px] border-l-[1px] border-r-[1px]">
        <Editable
          initialText={name}
          saveFunc={(text: string) => changeTableNameHandler(id, text)}
          textStyles={'font-bold cursor-text'}
        />
      </div>
      <div className="">
        <table>
          <Handle type="target" position={Position.Right} style={{ background: '#A9A9A9' }} />
          <thead className="border-black border-[1px]">
            <tr>
              <th className="border-black border-r-[1px]">Field</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr className="border-black border-[1px]" key={`key-${idx}`}>
                <td className="relative font-medium px-4 py-[4px] border-black border-r-[1px]">
                  <Editable
                    initialText={row.field}
                    saveFunc={(text: string) => changeTableFieldNameHandler(idx, text)}
                    textStyles={'font-medium cursor-text'}
                  />

                  <Handle
                    type="source"
                    position={Position.Left}
                    style={{ display: 'block', background: '#A9A9A9' }}
                  />
                </td>
                <td className="px-4 font-medium">{row.type}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Button
          onClick={() => {
            addRowToTable('2', { field: 'Huh', type: 'String' });
          }}
        >
          Add row test
        </Button>
        <AddFieldDialog />
      </div>
    </div>
  );
};

export default Table;
