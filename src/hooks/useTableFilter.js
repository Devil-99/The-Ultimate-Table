import { useMemo, useState } from "react";

const useTableFilter = (data = []) => {
  const [filters, setFilters] = useState({});

  const handleFilterChange = (column, value) => {
    setFilters((prev) => ({
      ...prev,
      [column]: value,
    }));
  };

  const filteredData = useMemo(() => {
    return data.filter((row) =>
      Object.entries(filters).every(([column, value]) =>
        value ? row[column] === value : true
      )
    );
  }, [data, filters]);

  const uniqueValues = useMemo(() => {
    const values = {};

    data.forEach((row) => {
      Object.keys(row).forEach((key) => {
        if (!values[key]) {
          values[key] = new Set();
        }

        values[key].add(row[key]);
      });
    });

    return Object.fromEntries(
      Object.entries(values).map(([key, value]) => [
        key,
        [...value],
      ])
    );
  }, [data]);

  return {
    filters,
    uniqueValues,
    filteredData,
    handleFilterChange,
  };
};

export default useTableFilter;