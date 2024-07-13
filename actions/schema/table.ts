'use server';

import prisma from '@/lib/prisma';

export async function createNewTable() {
  try {
    const table = await prisma.table.create({
      data: {
        name: '',
        tableData: '',
        schemaId: ''
      }
    });

    return table;
  } catch (error) {
    console.log(error);
  }
}

export async function deleteAllTables() {
  try {
  } catch (error) {
    console.log(error);
  }
}
