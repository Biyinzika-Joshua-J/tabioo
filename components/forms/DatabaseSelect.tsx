import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

interface Props {
  value: string;
  onValueChange: any;
}

const databases = [
  {
    name: 'PostgreSQL',
    value: 'postgresql'
  },
  {
    name: 'MySQL',
    value: 'mysql'
  }
];

const DatabaseSelect = ({ value, onValueChange }: Props) => {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Choose database" />
      </SelectTrigger>
      <SelectContent>
        {databases.map((db, idx) => (
          <SelectItem key={`key-${idx}`} value={db.value}>
            {db.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default DatabaseSelect;
