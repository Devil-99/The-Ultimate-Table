import {
  Flex,
  IconButton,
  Select,
  Text,
} from "@chakra-ui/react";

import {
  GrPrevious,
  GrNext,
} from "react-icons/gr";

const TablePagination = ({
  totalRows,
  currentPage,
  totalPages,
  rowsPerPage,
  onRowsPerPageChange,
  onPrevious,
  onNext,
}) => {
  if (totalRows <= 10) {
    return null;
  }

  return (
    <Flex
      justify="space-between"
      align="center"
      mt={3}
      flexWrap="wrap"
    >
      <Flex
        align="center"
        gap={2}
      >
        <Text>Rows per page</Text>

        <Select
          size="sm"
          w="70px"
          value={rowsPerPage}
          onChange={(e) =>
            onRowsPerPageChange(
              e.target.value
            )
          }
        >
          {[10, 25, 50, 100].map(
            (value) => (
              <option
                key={value}
                value={value}
              >
                {value}
              </option>
            )
          )}
        </Select>
      </Flex>

      {totalPages > 1 && (
        <Flex
          align="center"
          gap={2}
        >
          <IconButton
            size="sm"
            icon={<GrPrevious />}
            onClick={onPrevious}
            isDisabled={currentPage === 1}
          />

          <Text>
            Page {currentPage} of {totalPages}
          </Text>

          <IconButton
            size="sm"
            icon={<GrNext />}
            onClick={onNext}
            isDisabled={
              currentPage === totalPages
            }
          />
        </Flex>
      )}
    </Flex>
  );
};

export default TablePagination;