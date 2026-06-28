import { useMemo } from "react";
import { Box, Table, Text } from "@chakra-ui/react";

import TableToolbar from "./components/TableToolbar";
import TableHeader from "./components/TableHeader";
import TableFilterRow from "./components/TableFilterRow";
import TableBody from "./components/TableBody";
import TablePagination from "./components/TablePagination";

import useTableFilter from "./hooks/useTableFilter";
import useTableSort from "./hooks/useTableSort";
import useTablePagination from "./hooks/useTablePagination";

import { exportToExcel } from "./utils/excelExport";
import { formatHeader } from "./utils/formatHeader";

const TableComponent = ({
  title = "",
  columns,
  data = [],
  enableFilter = false,
  enableExport = false,
  onRowClick,
  serverPagination = false,
  serialNumberOffset = 0,
}) => {

  /**
   * Generate columns automatically
   * if user doesn't provide them.
   */
  const tableColumns = useMemo(() => {

    if (columns?.length) {
      return columns;
    }

    if (!data.length) {
      return [];
    }

    return Object.keys(data[0]).map((key) => ({
      name: key,
      header: formatHeader(key),
      sortable: true,
      numeric: !isNaN(data[0][key]),
      width: "150px",
      render: (row) => row[key],
    }));

  }, [columns, data]);



  /**
   * Filtering
   */

  const {
    filters,
    uniqueValues,
    filteredData,
    handleFilterChange,
  } = useTableFilter(data);



  /**
   * Sorting
   */

  const {
    sortedData,
    sortColumn,
    sortOrder,
    handleSort,
  } = useTableSort(filteredData);



  /**
   * Pagination
   */

  const {
    currentRows,
    currentPage,
    rowsPerPage,
    totalPages,
    handleNextPage,
    handlePrevPage,
    handleRowsPerPageChange,
  } = useTablePagination(
    sortedData,
    serverPagination
  );



  const pageStartIndex =
    (currentPage - 1) * rowsPerPage;



  const handleExport = () => {

    exportToExcel({
      data: sortedData,
      columns: tableColumns,
      fileName: title,
    });

  };



  return (
    <Box
      bg="white"
      border="1px solid"
      borderColor="gray.200"
      rounded="md"
      p={5}
      w="100%"
    >

      <TableToolbar
        title={title}
        enableExport={enableExport}
        onExport={handleExport}
      />

      {data.length === 0 ? (

        <Text>No data available</Text>

      ) : (

        <Box
          overflowX="auto"
          overflowY="auto"
          maxH="65vh"
        >

          <Table
            variant="striped"
            sx={{
              tableLayout: "fixed",
              minWidth: "700px",
            }}
          >

            <TableHeader
              columns={tableColumns}
              sortColumn={sortColumn}
              sortOrder={sortOrder}
              onSort={handleSort}
            />

            {enableFilter && (

              <TableFilterRow
                columns={tableColumns}
                filters={filters}
                uniqueValues={uniqueValues}
                onFilterChange={handleFilterChange}
              />

            )}

            <TableBody
              rows={currentRows}
              columns={tableColumns}
              pageStartIndex={pageStartIndex}
              serverPagination={serverPagination}
              serialNumberOffset={serialNumberOffset}
              onRowClick={onRowClick}
            />

          </Table>

        </Box>

      )}

      {!serverPagination && (

        <TablePagination
          totalRows={sortedData.length}
          currentPage={currentPage}
          totalPages={totalPages}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={
            handleRowsPerPageChange
          }
          onPrevious={handlePrevPage}
          onNext={handleNextPage}
        />

      )}

    </Box>
  );
};

export default TableComponent;