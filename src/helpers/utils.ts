import { clsx, type ClassValue } from "clsx";
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
export function downloadCSV(name: string, rows: (string | number | boolean)[][]) {
  const data = rows
    .map((row) => row.map((v) => '"' + String(v).replaceAll('"', '""') + '"').join(","))
    .join("\r\n");
  const url = URL.createObjectURL(new Blob([data], { type: "text/csv;charset=utf-8;" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
