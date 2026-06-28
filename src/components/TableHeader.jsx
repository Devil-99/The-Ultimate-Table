import { Text, Th, Thead, Tr } from "@chakra-ui/react";

const TableHeader = ({
  columns,
  sortColumn,
  sortOrder,
  onSort,
}) => {
  return (
    <Thead
      position="sticky"
      top={0}
      bg="green.800"
      zIndex={1}
    >
      <Tr>
        <Th
          w="80px"
          color="white"
          textAlign="center"
          border="1px solid"
        >
          Sr. No.
        </Th>

        {columns.map((column) => (
          <Th
            key={column.name}
            color="white"
            textAlign="center"
            border="1px solid"
            w={column.width || "150px"}
            cursor={column.sortable ? "pointer" : "default"}
            onClick={() =>
              column.sortable && onSort(column.name)
            }
          >
            {column.header}

            {sortColumn === column.name && (
              <Text as="span" ml={1}>
                {sortOrder === "asc" ? "▲" : "▼"}
              </Text>
            )}
          </Th>
        ))}
      </Tr>
    </Thead>
  );
};

export default TableHeader;