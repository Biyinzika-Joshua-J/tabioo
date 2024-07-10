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
    }),
  database: z.string().min(2, {
    message: 'Please select a database'
  })
});

export const defaultValuesCreateSchemaForm = {
  name: '',
  about: '',
  database: ''
};
