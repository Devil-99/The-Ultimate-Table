/**
 * Converts snake_case or camelCase to a readable header.
 *
 * Example:
 * user_name -> User Name
 * firstName -> First Name
 */

export const formatHeader = (key = "") => {
  return key
    .replace(/([A-Z])/g, " $1")      // camelCase -> camel Case
    .replace(/_/g, " ")              // snake_case -> snake case
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};