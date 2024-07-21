'use client';
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import ToolTip from '@/components/shared/ToolTip';
import CopyToClipBoard from '@/components/forms/CopyToClipBoard';
import { Share } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { useSession } from 'next-auth/react';
import { createShareLink } from '@/actions/schema/share';
import { v4 as uuid4 } from 'uuid';
import { getRootUrl } from '@/utils/url';
import { useToast } from '@/components/ui/use-toast';

interface Props {
  schemaId: string;
}

const ShareSchemaDialog = ({ schemaId }: Props) => {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [canEdit, setCanEdit] = useState(false);
  const { data } = useSession();
  const userId = data?.user?.id;
  const shareSchemaLinkId = uuid4();
  const url = getRootUrl();
  const text = `${url}/schema?id=${schemaId}&shared=${shareSchemaLinkId}`;

  const saveSharedLinkHandler = async () => {
    if (!userId) return;
    const link = await createShareLink(schemaId, userId, {
      id: shareSchemaLinkId,
      url: text,
      canEdit
    });
    setOpen(false);
    if (link) {
      toast({
        title: 'Share link has been saved',
        description: ''
      });
    } else {
      toast({
        title: 'Error ocurred while creating a share link. Please try again.',
        description: '',
        variant: 'destructive'
      });
    }
    return link;
  };

  const switchHandler = (value: boolean) => {
    setCanEdit(value);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="px-2 py-2 relative flex cursor-pointer select-none items-center rounded-sm  text-sm outline-none hover:bg-accent focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 w-full">
        <Share height={15} />
        <span>Share schema</span>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Share schema</DialogTitle>
          <div className="py-4">
            <CopyToClipBoard text={text} />
          </div>
          <div className="flex items-center space-x-4">
            <div>
              <span>Can edit schema:</span>
            </div>
            <div>
              <Switch onCheckedChange={switchHandler} />
            </div>
          </div>
        </DialogHeader>
        <DialogFooter>
          <Button className="w-full" onClick={saveSharedLinkHandler}>
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ShareSchemaDialog;
