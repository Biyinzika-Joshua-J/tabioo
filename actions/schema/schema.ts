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
    const schema = await prisma.schema.create({
      // @ts-ignore
      data: {
        name,
        description: about,
        numberOfTables: 0,
        userId: session?.user?.id
      }
    });
    revalidatePath('/dashboard');
    return schema;
  } catch (error) {
    return false;
  }
}

export async function fetchSchemas(page = 1) {
  const session = await auth();
  const pageSize = 10;

  try {
    const totalCount = await prisma.schema.count({
      where: {
        userId: session?.user?.id
      }
    });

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
      },
      skip: (page - 1) * pageSize,
      take: pageSize
    });

    return {
      schemas,
      totalCount,
      totalPages: Math.ceil(totalCount / pageSize),
      currentPage: page
    };
  } catch (error) {
    console.log(error);
    throw new Error('Error fetching schemas');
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
    return false;
  }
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
        rows: table.row
          .map((row) => ({
            field: row.field,
            type: row.type,
            rowId: row.id,
            sourceId: row.sourceId,
            targetId: row.targetId,
            hasTargetHandle: row.hasTargetHandle,
            hasSourceHandle: row.hasSourceHandle,
            rowNumber: row.rowNumber
          }))
          .sort((a, b) => a.rowNumber - b.rowNumber)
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

export async function checkIfCurrentUserIsSchemaOwner(schemaId: string) {
  try {
    const session = await auth();

    const schema = await prisma.schema.findUnique({
      where: {
        id: schemaId
      },
      include: {
        user: true
      }
    });

    if (!schema) return false;

    const schemaUser = schema.user.id;
    const sessionUser = session?.user?.id;

    if (schemaUser !== sessionUser) return false;

    return true;
  } catch (error) {
    console.log(error);
  }
}
