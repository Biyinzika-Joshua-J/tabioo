'use client';
import { ChatTeardropDots } from 'phosphor-react';
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import { WidgetForm } from './WidgetForm';
export function FeedbackWidget() {
  return (
    <Popover className="fixed bottom-4 right-4 md:bottom-8 md:right-8 flex flex-col items-end">
      <PopoverPanel>
        <WidgetForm />
      </PopoverPanel>
      <PopoverButton className="rounded-full px-3 h-12 text-muted font-bold bg-primary flex items-center group">
        {/* create a group */}
        <ChatTeardropDots className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-linear">
          {/* on hover increase width */}
          {/* any element that overflows the max-width will be hidden */}
          <span className="pl-2"></span>
          Feedback
        </span>
      </PopoverButton>
    </Popover>
  );
}
