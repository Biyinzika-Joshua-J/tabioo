'use server';
import prisma from '@/lib/prisma';
import { EdgeTExtended } from '@/lib/state/types';

export async function fetchEdgesInSchema(schemaId: string) {
  try {
    const edges = prisma.edge.findMany({
      where: {
        schemaId
      }
    });
    return edges;
  } catch (error) {
    console.log(error);
  }
}

export async function addEdge(edge: EdgeTExtended, schemaId: string) {
  try {
    const { id, source, sourceHandle, target, targetHandle } = edge;

    const createdEdge = await prisma.edge.create({
      data: {
        id,
        source,
        sourceId: sourceHandle,
        target,
        targetId: targetHandle,
        schemaId
      }
    });

    return createdEdge;
  } catch (error) {
    console.log(error);
  }
}
