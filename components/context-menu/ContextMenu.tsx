import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger
} from '@/components/ui/context-menu';

import React from 'react';

interface Props {
  children: React.ReactNode;
  menuItems: {
    value: string;
    method: any;
  }[];

  classes?: string;
}

const Menu = ({ children, menuItems, classes }: Props) => {
  return (
    <div className="w-full h-full">
      <ContextMenu>
        <ContextMenuTrigger className={`cursor-pointer block w-full  ${classes && classes}`}>
          {children}
        </ContextMenuTrigger>
        <ContextMenuContent>
          {menuItems.map((item, idx) => (
            <ContextMenuItem key={`key-${idx}`} onClick={item.method}>
              {item.value}
            </ContextMenuItem>
          ))}
        </ContextMenuContent>
      </ContextMenu>
    </div>
  );
};

export default Menu;
