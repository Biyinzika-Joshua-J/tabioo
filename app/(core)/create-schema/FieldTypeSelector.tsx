import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

const FieldTypeSelector = ({ setFieldType }: { setFieldType: (type: string) => void }) => {
  return (
    <Select onValueChange={(value) => setFieldType(value)}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Field type" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="string">String</SelectItem>
        <SelectItem value="int">Int</SelectItem>
        <SelectItem value="json">Json</SelectItem>
      </SelectContent>
    </Select>
  );
};

export default FieldTypeSelector;
