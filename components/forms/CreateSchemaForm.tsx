'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller } from 'react-hook-form';
import { useState } from 'react';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '../ui/textarea';
import DatabaseSelect from './DatabaseSelect';
import { createSchema } from '@/actions/schema/schema';
import { useToast } from '../ui/use-toast';
import { createSchemaForm, defaultValuesCreateSchemaForm } from '@/schemas/forms/schemas';
import { revalidatePath } from 'next/cache';
import { useRouter } from 'next/navigation';
import { useFormState } from 'react-dom';

export function CreateSchemaForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { toast } = useToast();

  const router = useRouter();

  // 1. Define your form.
  const form = useForm<z.infer<typeof createSchemaForm>>({
    resolver: zodResolver(createSchemaForm),
    defaultValues: {
      ...defaultValuesCreateSchemaForm
    }
  });

  // 2. Define a submit handler.

  async function onSubmit(values: z.infer<typeof createSchemaForm>) {
    setIsSubmitting(true);
    const schema = await createSchema(values);
    setIsSubmitting(false);
    if (schema) {
      toast({
        title: 'Schema has been created successfully',
        description: ''
      });
      form.reset();
      router.push('/dashboard');
    } else {
      toast({
        title: 'Error ocurred while creating schema. Please try again.',
        description: '',
        variant: 'destructive'
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="flex sm:flex-row max-sm:flex-col max-sm:space-y-10 sm:items-center sm:space-x-10">
          <div className="w-full">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input
                      className="w-full no-focus focus:ring-0"
                      placeholder="Schema name"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>Enter name of your schema</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* <div className="sm:w-1/2 w-full">
            <FormField
              control={form.control}
              name="database"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Database</FormLabel>
                  <FormControl>
                    <DatabaseSelect value={field.value} onValueChange={field.onChange} />
                  </FormControl>
                  <FormDescription>Please choose a database</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div> */}
        </div>
        <div className="">
          <FormField
            control={form.control}
            name="about"
            render={({ field }) => (
              <FormItem>
                <FormLabel>About</FormLabel>
                <FormControl>
                  <Textarea
                    className=" no-focus focus:ring-0"
                    placeholder="About your schema..."
                    {...field}
                  />
                </FormControl>
                <FormDescription>Enter a few details about your schema</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <Button type="submit" disabled={!form.formState.isValid || form.formState.isSubmitting}>
          {isSubmitting ? 'Creating schema...' : 'Create schema'}
        </Button>
      </form>
    </Form>
  );
}
