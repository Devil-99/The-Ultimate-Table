import { useMemo, useState, useEffect } from "react";

const useTablePagination = (
  data = [],
  serverPagination = false,
  defaultRowsPerPage = 10
) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(defaultRowsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [data, rowsPerPage]);

  const totalPages = Math.ceil(data.length / rowsPerPage);

  const currentRows = useMemo(() => {
    if (serverPagination) {
      return data;
    }

    const start = (currentPage - 1) * rowsPerPage;

    return data.slice(start, start + rowsPerPage);
  }, [data, currentPage, rowsPerPage, serverPagination]);

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleRowsPerPageChange = (value) => {
    setRowsPerPage(Number(value));
  };

  return {
    currentPage,
    rowsPerPage,
    totalPages,
    currentRows,

    setCurrentPage,

    handleNextPage,
    handlePrevPage,
    handleRowsPerPageChange,
  };
};

export default useTablePagination;