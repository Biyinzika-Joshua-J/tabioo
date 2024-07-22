import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel
} from '@/components/ui/select';
import { relationalDatabaseFieldTypes } from '@/data/field-types';
import { ScrollArea } from '@/components/ui/scroll-area';

const FieldTypeSelector = ({ setFieldType }: { setFieldType: (type: string) => void }) => {
  return (
    <Select onValueChange={(value) => setFieldType(value)}>
      <SelectTrigger className="w-full no-focus focus:ring-0 ">
        <SelectValue placeholder="Field type" />
      </SelectTrigger>
      <SelectContent position="item-aligned" className="no-focus">
        <ScrollArea className="h-72">
          <SelectGroup>
            <SelectLabel>Numeric Data Types</SelectLabel>
            {relationalDatabaseFieldTypes
              .filter((field) => field.data === 'numeric')
              .map((field, idx) => (
                <SelectItem key={`key-${idx}`} value={field.type}>
                  {field.type}
                </SelectItem>
              ))}
          </SelectGroup>
          <SelectGroup>
            <SelectLabel>Date and Time Data Types</SelectLabel>
            {relationalDatabaseFieldTypes
              .filter((field) => field.data === 'date')
              .map((field, idx) => (
                <SelectItem key={`key-${idx}`} value={field.type}>
                  {field.type}
                </SelectItem>
              ))}
          </SelectGroup>
          <SelectGroup>
            <SelectLabel>String Data Types</SelectLabel>
            {relationalDatabaseFieldTypes
              .filter((field) => field.data === 'string')
              .map((field, idx) => (
                <SelectItem key={`key-${idx}`} value={field.type}>
                  {field.type}
                </SelectItem>
              ))}
          </SelectGroup>
          <SelectGroup>
            <SelectLabel>Boolean Data Type</SelectLabel>
            {relationalDatabaseFieldTypes
              .filter((field) => field.data === 'boolean')
              .map((field, idx) => (
                <SelectItem key={`key-${idx}`} value={field.type}>
                  {field.type}
                </SelectItem>
              ))}
          </SelectGroup>
          <SelectGroup>
            <SelectLabel>Spatial Data Types</SelectLabel>
            {relationalDatabaseFieldTypes
              .filter((field) => field.data === 'geometry')
              .map((field, idx) => (
                <SelectItem key={`key-${idx}`} value={field.type}>
                  {field.type}
                </SelectItem>
              ))}
          </SelectGroup>
          <SelectGroup>
            <SelectLabel>JSON Data Type</SelectLabel>
            {relationalDatabaseFieldTypes
              .filter((field) => field.data === 'json')
              .map((field, idx) => (
                <SelectItem key={`key-${idx}`} value={field.type}>
                  {field.type}
                </SelectItem>
              ))}
          </SelectGroup>
          <SelectGroup>
            <SelectLabel>Other Data Types</SelectLabel>
            {relationalDatabaseFieldTypes
              .filter((field) => field.data === 'others')
              .map((field, idx) => (
                <SelectItem key={`key-${idx}`} value={field.type}>
                  {field.type}
                </SelectItem>
              ))}
          </SelectGroup>
        </ScrollArea>
      </SelectContent>
    </Select>
  );
};

export default FieldTypeSelector;
