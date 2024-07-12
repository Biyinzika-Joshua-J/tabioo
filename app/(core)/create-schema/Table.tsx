import { Button } from '@/components/ui/button';
import React from 'react';
import { NodeProps, Handle, Position } from 'reactflow';
import AddFieldDialog from './AddFieldDialog';
import { useAppSelector, useAppDispatch } from '@/lib/state/hooks';
import {
  updateTableName,
  updateFieldName,
  updateFieldType,
  addRow,
  updateTablePosition,
  deleteTable,
  deleteRow
} from '@/lib/state/features/tablesSlice';
import { ProviderState } from '@/lib/state/types';
import InlineEditableInput from '@/components/inputs/InlineEditableInput';
import Editable from '@/components/inputs/InlineEditableInput';
import Menu from '@/components/context-menu/ContextMenu';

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

  const changeTableFieldTypeHandler = () => {
    // ...
  };

  const tableContextMenu = [
    {
      value: 'Delete Table',
      method: () => {
        dispatch(deleteTable({ tableId: id }));
      }
    }
  ];

  const fieldContextMenu = [
    {
      value: 'Add foreign key',
      method: () => {
        alert('foreign key added...');
      }
    }
  ];

  return (
    <div
      className=" bg-white min-w-52"
      draggable
      onDragStart={() => console.log('I have been draged')}
    >
      <Menu menuItems={tableContextMenu}>
        <div className="bg-[#ddd]  py-2 px-4 text-center border-black border-t-[1px] border-l-[1px] border-r-[1px]">
          <Editable
            initialText={name}
            saveFunc={(text: string) => changeTableNameHandler(id, text)}
            textStyles={'font-bold cursor-text'}
          />
        </div>
      </Menu>
      <div className="">
        <table className="min-w-52 w-full">
          {/* <Handle type="target" position={Position.Right} style={{ background: '#A9A9A9' }} /> */}
          <thead className="border-black border-[1px]">
            <tr>
              <th className="border-black border-r-[1px]">Field</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody className="w-full">
            {rows.map((row, idx) => (
              <tr
                className="border-black border-[1px]"
                key={`key-${name}-${idx}-${row.field}-${row.type}`}
              >
                <td className="relative font-medium px-4 py-[4px] border-black border-r-[1px] ">
                  <Editable
                    initialText={row.field}
                    saveFunc={(text: string) => changeTableFieldNameHandler(idx, text)}
                    textStyles={'font-medium cursor-text'}
                  />

                  <Handle
                    type="source"
                    position={Position.Left}
                    style={{ display: 'block', background: '#000' }}
                    id={`${row.field}-${idx}-${id}`}
                  />
                </td>
                <td className=" font-medium relative">
                  <Menu
                    menuItems={[
                      ...fieldContextMenu,
                      {
                        value: 'Delete field',
                        method: () => {
                          dispatch(deleteRow({ tableId: id, rowIdx: idx }));
                        }
                      }
                    ]}
                    classes="px-4"
                  >
                    {row.type}
                  </Menu>
                  <Handle
                    type="target"
                    position={Position.Right}
                    style={{ display: 'block', background: '#000' }}
                    id={`${row.field}-${row.type}-${idx}-${id}`}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <AddFieldDialog tableId={id} />
      </div>
    </div>
  );
};

export default Table;
