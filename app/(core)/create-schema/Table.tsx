import { Button } from '@/components/ui/button';
import React from 'react';
import { NodeProps, Handle, Position } from 'reactflow';
import AddFieldDialog from './AddFieldDialog';
import { useAppSelector, useAppDispatch } from '@/lib/state/hooks';
import {
  updateTableName,
  updateFieldName,
  updateFieldType
} from '@/lib/state/features/tablesSlice';
import { ProviderState } from '@/lib/state/types';
import InlineEditableInput from '@/components/inputs/InlineEditableInput';
import Editable from '@/components/inputs/InlineEditableInput';

const Table = ({
  data: { name, rows, id }
}: NodeProps<{ name: string; rows: { field: string; type: string }[]; id: string }>) => {
  const dispatch = useAppDispatch();
  const tablesState = useAppSelector<ProviderState>((state) => state.tables);

  const changeTableNameHandler = (id: string, newName: string) => {
    const data = { id, newName };

    dispatch(updateTableName({ newName, id }));
  };
  // console.log(tablesState) use it to check if the table data has been updated

  const changeTableFieldNameHandler = () => {
    // ...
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
                  {row.field}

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
        <AddFieldDialog />
      </div>
    </div>
  );
};

export default Table;
