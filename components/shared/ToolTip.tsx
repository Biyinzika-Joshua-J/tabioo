import React from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface Props {
  content: string;
  children: React.ReactNode;
  onClickHandler?: () => void;
}

const ToolTip = ({ content, children, onClickHandler }: Props) => {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          className="border-primary border-2 px-2 py-2 rounded-md"
          onClick={onClickHandler}
        >
          {children}
        </TooltipTrigger>
        <TooltipContent>
          <p>{content}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default ToolTip;
