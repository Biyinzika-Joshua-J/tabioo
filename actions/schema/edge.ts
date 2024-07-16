'use server';
import prisma from '@/lib/prisma';
import { EdgeTExtended } from '@/lib/state/types';

export async function fetchEdgesInSchema(schemaId: string) {
  try {
    const edges = prisma.edge.findMany({
      where: {
        schemaId
      },
      select: {
        id: true,
        source: true,
        sourceHandle: true,
        target: true,
        targetHandle: true,
        type: true
      }
    });
    return edges;
  } catch (error) {
    console.log(error);
  }
}

export async function addEdge(
  edge: EdgeTExtended,
  schemaId: string,
  tableId: string,
  rowId: string
) {
  try {
    const { id, source, sourceHandle, target, targetHandle } = edge;

    const createdEdge = await prisma.edge.create({
      data: {
        id,
        source,
        sourceHandle,
        target,
        targetHandle,
        schemaId,
        tableId,
        rowId
      }
    });

    return createdEdge;
  } catch (error) {
    console.log(error);
  }
}
