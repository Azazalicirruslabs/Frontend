'use client';

import { TablePagination } from '@mui/material';

type PaginationProps = {
  page: number;
  limit: number;
  total: number;
  onPageChange: (event: unknown, newPage: number) => void;
  onRowsPerPageChange: (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => void;
};

export default function Pagination({
  page,
  limit,
  total,
  onPageChange,
  onRowsPerPageChange,
}: PaginationProps) {
  return (
    <TablePagination
      component="div"
      count={total}
      page={page - 1}
      onPageChange={onPageChange}
      rowsPerPage={limit}
      onRowsPerPageChange={onRowsPerPageChange}
      rowsPerPageOptions={[5, 10, 20, 50]}
    />
  );
}
