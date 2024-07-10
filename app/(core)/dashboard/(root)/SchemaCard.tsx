'use client';
import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FilePenLine, Share, Trash2, Table } from 'lucide-react';
import Link from 'next/link';
import ToolTip from '@/components/shared/ToolTip';
import Postgresql from '@/components/database-icons/Postgresql';
import { truncateSentences } from '@/utils/text';

interface Props {
  id: number;
  title: string;
  dateCreated?: string;
  dateUpdated?: string;
  tables: number;
  database: string;
}

const description =
  "This is a short description that will be truncated. It should only show a few lines of text before the 'More' button appears This is a short description that will be truncated. It should only show a few lines of text before the 'More' button appears This is a short description that will be truncated. It should only show a few lines of text before the 'More' button appears.";

const SchemaCard = () => {
  const [seeMore, setSeeMore] = useState(false);
  const descriptionTextLimit = 30;
  return (
    <>
      <Card className="w-full">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Schema name</CardTitle>
          <div className="flex flex-row items-center space-x-2">
            <ToolTip
              content="Delete schema"
              onClickHandler={() => {
                alert('Deleted...');
              }}
            >
              <Trash2 height={18} />
            </ToolTip>

            <ToolTip
              content="Share your schema with others"
              onClickHandler={() => {
                alert('Share...');
              }}
            >
              <Share height={18} />
            </ToolTip>

            <Button asChild>
              <Link href={'/create-schema'} target="_blank">
                <FilePenLine height={18} />
                <span className="ml-2">Edit Schema</span>
              </Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <CardDescription>
            {description.split(' ').length > descriptionTextLimit ? (
              <>
                {seeMore ? (
                  <>
                    <span>{truncateSentences(description, description.length)}</span>
                    <button
                      className="cursor-pointer ml-2 underline underline-offset-1"
                      onClick={() => setSeeMore((prev) => !prev)}
                    >
                      {' '}
                      See less
                    </button>
                  </>
                ) : (
                  <>
                    <span>
                      {truncateSentences(description, descriptionTextLimit)}
                      <span>...</span>
                    </span>
                    <button
                      className="cursor-pointer ml-2 underline underline-offset-1"
                      onClick={() => setSeeMore((prev) => !prev)}
                    >
                      {' '}
                      See more
                    </button>
                  </>
                )}
              </>
            ) : (
              <>{truncateSentences(description, description.length)}</>
            )}
          </CardDescription>
        </CardContent>
        <CardFooter>
          <div className="flex flex-row items-center space-x-2">
            <div className="flex flex-row items-center space-x-2">
              <Postgresql />
              <span>PostgreSQL</span>
            </div>

            <div className="flex flex-row items-center space-x-2">
              <Table />
              <span>{`${20}`} Tables</span>
            </div>
          </div>
        </CardFooter>
      </Card>
    </>
  );
};

export default SchemaCard;
