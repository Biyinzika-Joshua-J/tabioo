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
import { FilePenLine, Share, Trash2, Eye } from 'lucide-react';
import Link from 'next/link';
import ToolTip from '@/components/shared/ToolTip';
import { truncateSentences } from '@/utils/text';
import { deleteSchema } from '@/actions/schema/schema';
import CopyToClipBoard from '@/components/forms/CopyToClipBoard';
import { Switch } from '@/components/ui/switch';
import { deleteSharedLink, updateSharedLinkPermissions } from '@/actions/schema/share';
import { useToast } from '@/components/ui/use-toast';

interface Props {
  id: string;
  name: string;
  views: number;
  url: string;
  canEdit: boolean;
}

const SharedSchemaCard = ({ name, id, views, url, canEdit }: Props) => {
  const { toast } = useToast();

  const [switchValue, setSwitchValue] = useState(canEdit);

  const switchHandler = async (value: boolean) => {
    setSwitchValue((prev) => !prev);
    const link = await updateSharedLinkPermissions(id, value);
    console.log(link);
  };

  return (
    <>
      <Card className="w-full">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>{name}</CardTitle>
          <div className="flex flex-row items-center space-x-2">
            <Button
              onClick={async () => {
                const schema = await deleteSharedLink(id);
                if (schema) {
                  toast({
                    title: 'Link has been deleted successfully',
                    description: ''
                  });
                } else {
                  toast({
                    title: 'Error ocurred while deleting link. Please try again.',
                    description: '',
                    variant: 'destructive'
                  });
                }
              }}
              className="flex items-center space-x-2"
            >
              <Trash2 height={15} />
              <span>Delete link</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <CardDescription>
            <div className="py-2">
              <CopyToClipBoard text={url} />
            </div>
            <div className="flex items-center space-x-3 py-2">
              <div>Can edit schema:</div>
              <div>
                <Switch onCheckedChange={switchHandler} checked={switchValue} />
              </div>
            </div>
          </CardDescription>
        </CardContent>
        <CardFooter>
          <div className="flex flex-row items-center space-x-2">
            <div className="flex flex-row items-center space-x-2">
              <Eye />
              <span>{`${views} views`}</span>
            </div>
          </div>
        </CardFooter>
      </Card>
    </>
  );
};

export default SharedSchemaCard;
