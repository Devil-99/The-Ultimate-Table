import { useMemo, useState } from "react";

const compareValues = (a, b, order) => {
  if (a == null) return 1;
  if (b == null) return -1;

  if (typeof a === "number" && typeof b === "number") {
    return order === "asc" ? a - b : b - a;
  }

  return order === "asc"
    ? String(a).localeCompare(String(b))
    : String(b).localeCompare(String(a));
};

const useTableSort = (data = []) => {
  const [sortColumn, setSortColumn] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const handleSort = (column) => {
    if (sortColumn === column) {
      if (sortOrder === "asc") {
        setSortOrder("desc");
      } else if (sortOrder === "desc") {
        setSortColumn("");
        setSortOrder("");
      } else {
        setSortOrder("asc");
      }
    } else {
      setSortColumn(column);
      setSortOrder("asc");
    }
  };

  const sortedData = useMemo(() => {
    if (!sortColumn || !sortOrder) {
      return [...data];
    }

    return [...data].sort((a, b) =>
      compareValues(a[sortColumn], b[sortColumn], sortOrder)
    );
  }, [data, sortColumn, sortOrder]);

  return {
    sortedData,
    sortColumn,
    sortOrder,
    handleSort,
  };
};

export default useTableSort;