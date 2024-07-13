'use client';
import React from 'react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';

const SearchSchemaInput = () => {
  return (
    <div className="flex space-x-3">
      <div className="w-full">
        <Input placeholder="Search schema..." />
      </div>
      <div>
        <Button onClick={() => {}}>Search</Button>
      </div>
    </div>
  );
};

export default SearchSchemaInput;
