import * as XLSX from "xlsx";
import { getCurrentDateTime } from "./dateUtils";

/**
 * Exports table data to Excel.
 *
 * @param {Object} params
 * @param {Array} params.data
 * @param {Array} params.columns
 * @param {String} params.fileName
 * @param {Function} params.onError
 */

export const exportToExcel = ({
  data = [],
  columns = [],
  fileName = "Sheet1",
  onError,
}) => {
  try {
    const exportData = data.map((row, index) => {
      const formattedRow = {
        "Sr. No.": index + 1,
      };

      columns.forEach((column, columnIndex) => {
        const header = column.header || `Column ${columnIndex + 1}`;

        let value;

        if (typeof column.exportValue === "function") {
          value = column.exportValue(row);
        } else if (typeof column.render === "function") {
          const rendered = column.render(row);

          value =
            typeof rendered === "string" ||
            typeof rendered === "number"
              ? rendered
              : row[column.name];
        } else {
          value = row[column.name];
        }

        formattedRow[header] = value;
      });

      return formattedRow;
    });

    const worksheet = XLSX.utils.json_to_sheet(exportData);

    const workbook = XLSX.utils.book_new();

    const safeSheetName = fileName
      .replace(/[:\\/?*\[\]]/g, "_")
      .slice(0, 31);

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      safeSheetName
    );

    const safeFileName =
      fileName
        .replace(/[:\\/?*[\]"<>|]/g, "_")
        .replace(/\s+/g, "_") +
      "_" +
      getCurrentDateTime() +
      ".xlsx";

    XLSX.writeFile(workbook, safeFileName);
  } catch (error) {
    console.error(error);

    if (typeof onError === "function") {
      onError(error);
    }
  }
};