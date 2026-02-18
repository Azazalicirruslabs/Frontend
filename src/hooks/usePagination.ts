import { useCallback, useState } from 'react';

type UsePaginationProps = {
  initialPage?: number;
  initialLimit?: number;
};

export const usePagination = ({
  initialPage = 1,
  initialLimit = 10,
}: UsePaginationProps = {}) => {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);

  const resetPagination = useCallback(() => {
    setPage(1);
  }, []);

  const onPageChange = useCallback(
    (_: unknown, newPage: number) => {
      setPage(newPage);
    },
    [],
  );

  const onRowsPerPageChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setLimit(parseInt(event.target.value, 10));
      setPage(1);
    },
    [],
  );

  return {
    page,
    limit,
    setPage,
    setLimit,
    resetPagination,
    onPageChange,
    onRowsPerPageChange,
  };
};
