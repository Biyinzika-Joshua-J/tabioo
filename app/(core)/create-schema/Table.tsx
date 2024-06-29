import { Button } from '@/components/ui/button'
import React from 'react'
import { NodeProps, Handle, Position } from 'reactflow'
import AddFieldDialog from './AddFieldDialog'
import { useAppSelector } from '@/lib/state/hooks'
import { ProviderState } from '@/lib/state/types'

const rows = [
    { field: 'subscription_id', type: 'bigint' },
    { field: 'user_id', type: 'bigint' },
    { field: 'plan', type: 'varchar(50)' },
    { field: 'status', type: 'varchar(50)' },
    { field: 'created_at', type: 'datetime' }
]


const Table = ({data:{name}} : NodeProps<{name:string}>) => {

    const state = useAppSelector<ProviderState>(state => state.user)
    console.log(state)

  return (
    <div className=' bg-white min-w-52'>
        <div className='bg-[#ddd]  py-2 px-4 text-center border-black border-t-[1px] border-l-[1px] border-r-[1px]'>
            <span className="font-bold">{name}</span>
        </div>
        <div className=''>
            <table>
           
            <Handle type="target" position={Position.Right}   style={{ background: '#A9A9A9' }}/>
                <thead className='border-black border-[1px]'>
                    <tr>
                        <th className='border-black border-r-[1px]'>
                            Field
                        </th>
                        <th>
                            Type
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {
                        rows.map((row, idx) => (
                            <tr className='border-black border-[1px]' key={`key-${idx}`}>
                                <td className='relative font-medium px-4 py-[4px] border-black border-r-[1px]'>
                                    {row.field}
                                    
                                    <Handle type="source" position={Position.Left}   style={{display:'block' ,background: '#A9A9A9',  }}
                                       
                                    />
                                </td>
                                <td className='px-4 font-medium'>{row.type}</td>
                                
                            </tr>
                        ))
                    }
                </tbody>
            </table>
            <AddFieldDialog/>
        </div>
    </div>
  )
}

export default Table