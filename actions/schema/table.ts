'use server';

import prisma from '@/lib/prisma';
import { TableT } from '@/lib/state/types';
import { revalidatePath } from 'next/cache';

export async function addRowToTable(tableId: string, newRow: Row) {
  try {
    const { field, rowId, sourceId, targetId, type } = newRow;
    const row = await prisma.row.create({
      data: {
        field,
        type,
        sourceId,
        targetId,
        tableId,
        id: rowId
        // hasSourceHandle: true,
      }
    });

    return row;
  } catch (error) {
    console.log(error);
  }
}

// FE - Foreign key
export async function addFERowToTable(tableId: string, newRow: Row, targetRowId: string) {
  try {
    const { field, rowId, sourceId, targetId, type } = newRow;
    const row = await prisma.row.create({
      data: {
        field,
        type,
        sourceId,
        targetId,
        tableId,
        id: rowId,
        hasSourceHandle: true
      }
    });

    const targetRow = await prisma.row.update({
      where: {
        id: targetRowId
      },
      data: {
        hasTargetHandle: true
      }
    });

    return row;
  } catch (error) {
    console.log(error);
  }
}

export async function createNewTable(schemaId: string, newTableData: TableT, tablesCount: number) {
  try {
    const {
      data: { id, name, rows },
      position,
      type
    } = newTableData;

    const table = await prisma.table.create({
      data: {
        name,
        x: position.x,
        y: position.y,
        id,
        schemaId
      }
    });

    const row = rows[0];

    if (table) {
      // update schema table count whenever a new table is added OR deleted
      await prisma.schema.update({
        data: {
          numberOfTables: tablesCount + 1
        },
        where: {
          id: schemaId
        }
      });

      await addRowToTable(id, row);
      revalidatePath('/dashboard');
    }
  } catch (error) {
    console.log(error);
  }
}

export async function deleteAllTables(schemaId: string) {
  try {
    await prisma.table.deleteMany({
      where: {
        schemaId
      }
    });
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

type Row = {
  field: string;
  type: string;
  rowId: string;
  sourceId: string;
  targetId: string;
  rowNumber: number;
};

/*
  delete table action
  -- delete edges as well
  delete row
*/

export async function deleteTable(tableId: string, tableCount: number, schemaId: string) {
  try {
    // edges will automatically be deleted - CASCADE effect
    const table = await prisma.table.delete({
      where: {
        id: tableId
      }
    });

    // decrement schema tables

    if (table) {
      await prisma.schema.update({
        where: {
          id: schemaId
        },
        data: {
          numberOfTables: tableCount - 1
        }
      });
    }

    return table;
  } catch (error) {
    console.log(error);
  }
}

export async function deleteRow(rowId: string) {
  try {
    const row = await prisma.row.delete({
      where: {
        id: rowId
      }
    });
    return row;
  } catch (error) {
    console.log(error);
  }
}
