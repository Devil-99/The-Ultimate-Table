import { Select, Th, Tr } from "@chakra-ui/react";

const TableFilterRow = ({
  columns,
  filters,
  uniqueValues,
  onFilterChange,
}) => {
  return (
    <Tr bg="gray.100">

      <Th />

      {columns.map((column) => (
        <Th
          key={column.name}
          p={1}
        >
          {!column.numeric && (
            <Select
              size="sm"
              placeholder={`Filter ${column.header}`}
              value={filters[column.name] || ""}
              onChange={(e) =>
                onFilterChange(
                  column.name,
                  e.target.value
                )
              }
            >
              {uniqueValues[column.name]?.map((value) => (
                <option
                  key={value}
                  value={value}
                >
                  {value}
                </option>
              ))}
            </Select>
          )}
        </Th>
      ))}
    </Tr>
  );
};

export default TableFilterRow;