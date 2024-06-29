import React from 'react'
import { CirclePlus, CircleX, Save, ArrowRightFromLine, Share } from 'lucide-react'
import AddTableDialog from './AddTableDialog'
import { Button } from '@/components/ui/button'
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@/components/ui/tooltip"
  

const toolbarIcons = [
    {
        icon: <CirclePlus/>,
        tooltip: 'Add table',
        text: 'Add table',
        type:'add-table',
    },
    {
        icon: <CircleX/>,
        tooltip: 'Clear tables',
        text: 'Clear tables',
        type:'clear-tables',
    },
    {
        icon: <Save/>,
        tooltip: 'Save schema',
        text: 'Save schema',
        type:'save-schema',
    },
    {
        icon: <ArrowRightFromLine/>,
        tooltip: 'Export schema',
        text: 'Export schema',
        type:'export-schema',
    },
    {
        icon: <Share/>,
        tooltip: 'Share schema',
        text: 'Share schema',
        type:'share-schema',
    },
]

const Toolbar = () => {
  return (
    <div className="bg-[#6B50FF] z-50 text-white px-4 py-2 rounded-full absolute top-4 left-1/2 -translate-x-1/2">
        <div className='flex items-center space-x-6'>
            {
                toolbarIcons.map((toolbarItem, idx) => (
                    <div key={`key-${idx}`} >         
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger>
                                        {
                                            toolbarItem.type === 'add-table' && (<AddTableDialog>
                                                     {toolbarItem.icon}
                                            </AddTableDialog>)
                                        }
                                        {
                                              toolbarItem.type === 'clear-tables' && (  <Button onClick={()=>{}} className='rounded-full'>
                                              {toolbarItem.icon}
                                          </Button>)
                                        }
                                        {
                                             toolbarItem.type === 'save-schema' && (  <Button onClick={()=>{}} className='rounded-full'>
                                             {toolbarItem.icon}
                                         </Button>)
                                        }
                                        {
                                             toolbarItem.type === 'share-schema' && (  <Button onClick={()=>{}} className='rounded-full'>
                                             {toolbarItem.icon}
                                         </Button>)
                                        }

                                        {
                                              toolbarItem.type === 'export-schema' && (  <Button onClick={()=>{}} className='rounded-full'>
                                                {toolbarItem.icon}
                                             </Button>)
                                        }
                                      
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>
                                                {toolbarItem.tooltip}
                                            </p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default Toolbar