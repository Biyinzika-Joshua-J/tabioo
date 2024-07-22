import z from 'zod';

// 1. Create Schema Form
export const createSchemaForm = z.object({
  name: z.string().min(2, {
    message: 'Schema name must be at least 2 characters.'
  }),
  about: z
    .string()
    .min(10, {
      message: 'Schema bio must be at least 10 characters.'
    })
    .max(100, {
      message: 'Schema bio should not exceed 100 characters.'
    })
});

export const defaultValuesCreateSchemaForm = {
  name: '',
  about: ''
};

// 2. Add field form
export const addFieldForm = z.object({
  field: z
    .string()
    .min(1, 'Please enter a field name that is more than one character')
    .max(20, 'Please enter a field name that is less than 20 characters'),
  type: z.string().min(2, 'Please select a valid field type'),
  rowId: z.string().min(3, 'Row id must be greater than 3 characters'),
  sourceId: z.string().min(3, 'Source id must be greater than 3 characters'),
  targetId: z.string().min(3, 'Target id must be greater than 3 characters'),
  hasTargetHandle: z.boolean(),
  hasSourceHandle: z.boolean()
});

export const defaultValuesAddFieldForm = {
  field: '',
  type: 'INT'
};

// 3. Add foreign key
export const addForeignKeyForm = z.object({
  field: z.string().min(2, 'Please select a valid field type')
});

export const defaultValuesAddForeignKeyForm = {
  field: ''
};
