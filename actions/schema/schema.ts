'use server';
import { auth } from '@/auth';
import { createSchemaForm } from '@/schemas/forms/schemas';
import z from 'zod';
import prisma from '@/lib/prisma';
import { permanentRedirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

export async function createSchema(formData: z.infer<typeof createSchemaForm>) {
  const session = await auth();
  const { name, about } = formData;

  try {
    await prisma.schema.create({
      // @ts-ignore
      data: {
        name,
        description: about,
        numberOfTables: 0,
        userId: session?.user?.id
      }
    });
  } catch (error) {
    return 'Error';
  }

  revalidatePath('/dashboard');
  permanentRedirect('/dashboard');
}

export async function fetchSchemas() {
  const session = await auth();
  try {
    const schemas = await prisma.schema.findMany({
      orderBy: {
        createdAt: 'desc'
      },
      select: {
        name: true,
        id: true,
        description: true,
        numberOfTables: true
      },
      where: {
        userId: session?.user?.id
      }
    });
    return schemas;
  } catch (error) {
    console.log(error);
  }
}

export async function deleteSchema(id: string) {
  try {
    const schema = await prisma.schema.delete({
      where: {
        id
      }
    });
    revalidatePath('/dashboard');
    return schema;
  } catch (error) {
    console.log('Error deleting schema');
  }
  revalidatePath('/dashboard');
}

export async function shareSchema(id: number) {
  try {
    // ...
  } catch (error) {
    console.log('An error occurred');
  }
}

export async function fetchTablesInSchema(schemaId: string) {
  try {
    const tables = await prisma.table.findMany({
      where: {
        schemaId
      },
      include: {
        row: true
      }
    });

    const result = tables.map((table) => ({
      id: table.id,
      position: { x: table.x, y: table.y },
      data: {
        id: table.id,
        name: table.name,
        rows: table.row.map((row) => ({
          field: row.field,
          type: row.type,
          rowId: row.id,
          sourceId: row.sourceId,
          targetId: row.targetId,
          hasTargetHandle: row.hasTargetHandle,
          hasSourceHandle: row.hasSourceHandle
        }))
      },
      type: table.type
    }));

    return result;
  } catch (error) {
    console.log('Could not fetch tables');
  } finally {
    await prisma.$disconnect();
  }
}
