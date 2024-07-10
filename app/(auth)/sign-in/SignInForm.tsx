import * as React from 'react';

import { cn } from '@/lib/utils';

import { Button } from '@/components/ui/button';

import Image from 'next/image';

import { signIn } from '@/auth';

interface UserAuthFormProps extends React.HTMLAttributes<HTMLDivElement> {}

export function UserAuthForm({ className, ...props }: UserAuthFormProps) {
  return (
    <div className={cn('grid gap-6', className)} {...props}>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
      </div>
      <form
        action={async () => {
          'use server';
          await signIn('github', { redirectTo: '/dashboard' });
        }}
        className="w-full"
      >
        <Button variant="outline" type="submit" className="w-full">
          <div className="flex items-center space-x-5">
            <Image
              src={'/assets/logo/github.png'}
              alt="Github logo"
              width={20}
              height={20}
              className="invert"
            />

            <span>GitHub</span>
          </div>
        </Button>
      </form>

      <form
        action={async () => {
          'use server';
          await signIn('google', { redirectTo: '/dashboard' });
        }}
        className="w-full"
      >
        <Button variant="outline" className="w-full" type="submit">
          <div className="flex items-center space-x-5">
            <Image src={'/assets/logo/google.png'} alt="Google logo" width={20} height={20} />

            <span>Google</span>
          </div>
        </Button>
      </form>
    </div>
  );
}
