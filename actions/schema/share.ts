'use server';
import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function fetchSharedLinks(userId: string) {
  try {
    const links = await prisma.share.findMany({
      select: {
        id: true,
        canEdit: true,
        url: true,
        views: true,
        schema: {
          select: {
            name: true
          }
        }
      },
      where: {
        userId
      }
    });
    return links;
  } catch (error) {
    console.log(error);
  }
}

type SharedLink = {
  url: string;
  canEdit: boolean;
  id: string;
};

export async function createShareLink(
  schemaId: string,
  userId: string,
  sharedLinkDetails: SharedLink
) {
  try {
    const link = await prisma.share.create({
      data: {
        schemaId,
        userId,
        ...sharedLinkDetails
      }
    });

    revalidatePath('/dashboard/shared-schemas');
    return link;
  } catch (error) {
    console.log(error);
  }
}

export async function deleteSharedLink(sharedLinkId: string) {
  try {
    const link = await prisma.share.delete({
      where: {
        id: sharedLinkId
      }
    });

    revalidatePath('/dashboard/shared-schemas');
    return link;
  } catch (error) {
    console.log(error);
  }
}

export async function updateSharedLinkPermissions(sharedLinkId: string, value: boolean) {
  try {
    const link = await prisma.share.update({
      where: {
        id: sharedLinkId
      },
      data: {
        canEdit: value
      }
    });
    return link;
  } catch (error) {
    console.log(error);
  }
}

export async function updateViewCount(sharedLinkId: string) {
  try {
    await prisma.share.update({
      data: {
        views: {
          increment: 1
        }
      },
      where: {
        id: sharedLinkId
      }
    });
  } catch (error) {
    console.log(error);
  }
}

export async function retreiveSharedLinkDetails(sharedLinkId: string) {
  try {
    const link = await prisma.share.findUnique({
      where: {
        id: sharedLinkId
      },
      select: {
        canEdit: true
      }
    });

    return link;
  } catch (error) {
    console.log(error);
  }
}
