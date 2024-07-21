import React from 'react';
import Link from 'next/link';
import { Database } from 'lucide-react';
import { Button } from '../ui/button';

interface Props {
  redirectUrl: string;
  heading: string;
  subheading: string;
  buttonText: string;
}

const NoSchemaScreen = ({ redirectUrl, heading, subheading, buttonText }: Props) => {
  return (
    <div className="flex justify-center items-center h-full w-full">
      <div className="flex flex-col items-center space-y-2">
        <div className="flex justify-center items-center">
          <Database />
        </div>
        <h2 className="font-bold text-xl">{heading}</h2>
        <p>{subheading}</p>
        <Button asChild>
          <Link href={redirectUrl}>{buttonText}</Link>
        </Button>
      </div>
    </div>
  );
};

export default NoSchemaScreen;
