/**
 * Returns current date time in
 * YYYY-MM-DD_HH-MM-SS
 */

export const getCurrentDateTime = () => {
  const date = new Date();

  const pad = (value) => String(value).padStart(2, "0");

  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
  ].join("-") +
    "_" +
    [
      pad(date.getHours()),
      pad(date.getMinutes()),
      pad(date.getSeconds()),
    ].join("-");
};