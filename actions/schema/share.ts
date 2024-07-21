'use server';
import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function fetchSharedLinks(userId: string, page = 1) {
  const pageSize = 10;

  try {
    // Fetch the total count of shared links for the user
    const totalCount = await prisma.share.count({
      where: {
        userId
      }
    });

    // Fetch the paginated shared links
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
      },
      orderBy: {
        createdAt: 'desc'
      },
      skip: (page - 1) * pageSize,
      take: pageSize
    });

    return {
      links,
      totalCount,
      totalPages: Math.ceil(totalCount / pageSize),
      currentPage: page
    };
  } catch (error) {
    console.log(error);
    // throw new Error('Error fetching shared links');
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
    return false;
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
