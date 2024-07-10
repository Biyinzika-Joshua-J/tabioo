'use client';
import React from 'react';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious
} from '@/components/ui/pagination';
import { useRouter, useSearchParams } from 'next/navigation';

interface Props {
  totalPages: number;
  currentPage: number;
  itemsPerPage?: number;
  url_prefix: string;
}

const PaginationComp = ({ url_prefix, currentPage, totalPages }: Props) => {
  const pageNumbersToShow = 5;
  let startPage = Math.max(1, currentPage - Math.floor(pageNumbersToShow / 2));
  let endPage = Math.min(totalPages, startPage + pageNumbersToShow - 1);

  if (endPage - startPage + 1 < pageNumbersToShow) {
    startPage = Math.max(1, endPage - pageNumbersToShow + 1);
  }

  const pageNumbers = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);

  const router = useRouter();
  const searchParams = useSearchParams();

  // const currentPage = parseInt(searchParams.get('page') ?? '1');

  const nextHandler = () => {
    if (currentPage < totalPages) {
      router.push(`/${url_prefix}/?page=${currentPage + 1}`);
    }
  };

  const prevHandler = () => {
    if (currentPage > 1) {
      router.push(`/${url_prefix}/?page=${currentPage - 1}`);
    }
  };

  return (
    <Pagination className="">
      <PaginationContent>
        <PaginationItem className="cursor-pointer">
          <PaginationPrevious
            onClick={prevHandler}
            aria-disabled={currentPage <= 1}
            tabIndex={currentPage <= 1 ? -1 : undefined}
            className={`${currentPage <= 1 ? 'pointer-events-none opacity-50' : undefined} hide-pagination-btn-text`}
          />
        </PaginationItem>

        {pageNumbers.length > 1 &&
          pageNumbers.map(
            (page, idx) =>
              page != totalPages && (
                <>
                  <PaginationItem key={`key-${idx}`}>
                    <PaginationLink
                      className={`${currentPage === page && 'bg-primary hover:bg-primary-foreground hover:text-black dark:hover:text-white text-white'} cursor-pointer h-8 w-8 text-sm`}
                      onClick={() => {
                        router.push(`/${url_prefix}/?page=${page}`);
                      }}
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                </>
              )
          )}

        {totalPages === currentPage && (
          <PaginationItem>
            <PaginationLink
              className={`${currentPage === totalPages && 'bg-primary hover:bg-primary-foreground light:hover:text-black dark:hover:text-white text-white'} cursor-pointer h-8 w-8 text-sm`}
              onClick={() => {
                router.push(`/${url_prefix}/?page=${totalPages}`);
              }}
            >
              {totalPages}
            </PaginationLink>
          </PaginationItem>
        )}

        {currentPage < totalPages && (
          <>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>

            <PaginationItem>
              <PaginationLink
                className={`${currentPage === totalPages && 'bg-primary hover:bg-primary-foreground light:hover:text-black dark:hover:text-white text-white'} cursor-pointer h-8 w-8 text-sm`}
                onClick={() => {
                  router.push(`/${url_prefix}/?page=${totalPages}`);
                }}
              >
                {totalPages}
              </PaginationLink>
            </PaginationItem>
          </>
        )}

        <PaginationItem className="cursor-pointer">
          <PaginationNext
            onClick={nextHandler}
            aria-disabled={currentPage >= totalPages}
            tabIndex={currentPage >= totalPages ? -1 : undefined}
            className={`${currentPage >= totalPages ? 'pointer-events-none opacity-50' : undefined} hide-pagination-btn-text`}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export default PaginationComp;
