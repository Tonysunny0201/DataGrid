export function parseDraftValue(text, current) {
  if (typeof current === "number") {
    const n = Number(text);
    return Number.isFinite(n) ? n : current;
  }
  return text;
}

export function validateCell(columnKey, value) {
  if (columnKey === "name") {
    return String(value).trim().length >= 2;
  }
  if (columnKey === "age") {
    const n = Number(value);
    return Number.isInteger(n) && n >= 0 && n <= 120;
  }
  return true;
}

export const defaultColumns = [
  { key: "id", label: "ID", width: 90, minWidth: 70, editable: false },
  { key: "name", label: "Name", width: 240, minWidth: 140, editable: true },
  { key: "age", label: "Age", width: 110, minWidth: 90, editable: true }
];
