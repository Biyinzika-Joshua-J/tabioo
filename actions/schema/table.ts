'use server';

import prisma from '@/lib/prisma';

export async function createNewTable() {
  try {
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

export async function updateTableName(tableId: string, newTableName: string) {
  try {
    await prisma.table.update({
      data: {
        name: newTableName
      },
      where: {
        id: tableId
      }
    });
  } catch (error) {
    console.log(error);
  }
}

export async function updateTablePosition(tableId: string, x: number, y: number) {
  try {
    await prisma.table.update({
      data: {
        x,
        y
      },
      where: {
        id: tableId
      }
    });
  } catch (error) {
    console.log(error);
  }
}

export async function updateRowFieldName(rowId: string, newFieldName: string) {
  try {
    await prisma.row.update({
      data: {
        field: newFieldName
      },
      where: {
        id: rowId
      }
    });
  } catch (error) {
    console.log(error);
  }
}

export async function updateRowFieldType(rowId: string, newFieldType: string) {
  try {
    await prisma.row.update({
      data: {
        type: newFieldType
      },
      where: {
        id: rowId
      }
    });
  } catch (error) {
    console.log(error);
  }
}
