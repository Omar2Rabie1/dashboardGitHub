import { format } from "date-fns";

export function formatNumber(value = 0) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
}

export function formatCompactNumber(value = 0) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatDate(value) {
  if (!value) return "-";
  return format(new Date(value), "MMM d, yyyy");
}
