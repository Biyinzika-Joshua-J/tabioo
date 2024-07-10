'use server';
import { createSchemaForm } from '@/schemas/forms/schemas';
import z from 'zod';

export async function createSchema(formData: z.infer<typeof createSchemaForm>) {
  console.log(formData);
}
