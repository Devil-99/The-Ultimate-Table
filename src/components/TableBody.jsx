import { Tbody, Td, Tr } from "@chakra-ui/react";

const TableBody = ({
  rows,
  columns,
  serverPagination,
  serialNumberOffset,
  pageStartIndex,
  onRowClick,
}) => {
  return (
    <Tbody>

      {rows.map((row, rowIndex) => (

        <Tr
          key={rowIndex}
          _hover={{ bg: "gray.50" }}
        >

          <Td
            textAlign="center"
            fontWeight="medium"
          >
            {serverPagination
              ? serialNumberOffset + rowIndex + 1
              : pageStartIndex + rowIndex + 1}
          </Td>

          {columns.map((column) => (

            <Td
              key={column.name}
              textAlign={
                column.numeric
                  ? "center"
                  : "left"
              }
              minW={column.width || "150px"}
              p={2}
              onClick={() =>
                onRowClick?.(row)
              }
            >
              {column.render(row)}
            </Td>

          ))}

        </Tr>

      ))}

    </Tbody>
  );
};

export default TableBody;