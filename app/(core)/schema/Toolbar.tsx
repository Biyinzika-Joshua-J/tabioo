'use client';
import React from 'react';
import { CirclePlus, CircleX, Save, ArrowRightFromLine, Share, BookOpen } from 'lucide-react';
import AddTableDialog from './AddTableDialog';
import ExportDialog from './ExportDialog';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/lib/state/hooks';
import { deleteAllTables } from '@/lib/state/features/tablesSlice';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { deleteAllTables as deleteAllSchemaTables } from '@/actions/schema/table';

const toolbarIcons = [
  {
    icon: <CirclePlus />,
    tooltip: 'Add table',
    text: 'Add table',
    type: 'add-table'
  },
  {
    icon: <CircleX />,
    tooltip: 'Clear tables',
    text: 'Clear tables',
    type: 'clear-tables'
  },
  {
    icon: <Save />,
    tooltip: 'Save schema',
    text: 'Save schema',
    type: 'save-schema'
  },
  {
    icon: <ArrowRightFromLine />,
    tooltip: 'Export schema',
    text: 'Export schema',
    type: 'export-schema'
  },
  {
    icon: <Share />,
    tooltip: 'Share schema',
    text: 'Share schema',
    type: 'share-schema'
  }
];

const Toolbar = () => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  const { shared, canEdit } = useAppSelector((state: any) => state.shared);

  const schemaId = searchParams.get('id') ?? '';

  return (
    <div className="bg-primary z-50 text-white px-4 py-2 rounded-full absolute top-4 left-1/2 -translate-x-1/2">
      {canEdit ? (
        <div className="flex items-center space-x-2">
          <div className="">
            <Button asChild className="rounded-full">
              <Link
                href={'/how-to-create-a-schema'}
                target="_blank"
                className="flex flex-col items-center"
              >
                <span>
                  <BookOpen />
                </span>
                <span>How to create a schema?</span>
              </Link>
            </Button>
          </div>

          <div className="">
            <AddTableDialog>
              <CirclePlus />
              <span>Add table</span>
            </AddTableDialog>
          </div>

          <div className="">
            <Button
              onClick={() => {
                if (schemaId) {
                  deleteAllSchemaTables(schemaId);
                }
                dispatch(deleteAllTables());
              }}
              className="rounded-full flex flex-col items-center"
            >
              <span>
                <CircleX />
              </span>
              <span> Delete all tables</span>
            </Button>
          </div>
        </div>
      ) : canEdit === false && shared ? (
        <div className="flex justify-center">
          <span className="text-accent">This is a view only schema</span>
        </div>
      ) : (
        <div className="flex items-center space-x-2">
          <div className="">
            <Button asChild className="rounded-full">
              <Link
                href={'/how-to-create-a-schema'}
                target="_blank"
                className="flex flex-col items-center"
              >
                <span>
                  <BookOpen />
                </span>
                <span>How to create a schema?</span>
              </Link>
            </Button>
          </div>

          <div className="">
            <AddTableDialog>
              <CirclePlus />
              <span>Add table</span>
            </AddTableDialog>
          </div>

          <div className="">
            <Button
              onClick={() => {
                if (schemaId) {
                  deleteAllSchemaTables(schemaId);
                }
                dispatch(deleteAllTables());
              }}
              className="rounded-full flex flex-col items-center"
            >
              <span>
                <CircleX />
              </span>
              <span> Delete all tables</span>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Toolbar;
