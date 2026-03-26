import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, formatDistanceToNow, isToday, isYesterday } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function celsiusToFahrenheit(c: number): number {
  return parseFloat((c * 9 / 5 + 32).toFixed(1));
}

export function fahrenheitToCelsius(f: number): number {
  return parseFloat(((f - 32) * 5 / 9).toFixed(1));
}

export function formatTemp(celsius: number, unit: "C" | "F" = "F"): string {
  if (unit === "F") {
    return `${celsiusToFahrenheit(celsius)}°F`;
  }
  return `${celsius}°C`;
}

export function formatWatts(watts: number): string {
  if (watts >= 1000) return `${(watts / 1000).toFixed(2)} kW`;
  return `${Math.round(watts)} W`;
}

export function formatKwh(kwh: number): string {
  return `${kwh.toFixed(2)} kWh`;
}

export function formatCost(usd: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(usd);
}

export function formatTimestamp(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  if (isToday(d)) return `Today ${format(d, "h:mm a")}`;
  if (isYesterday(d)) return `Yesterday ${format(d, "h:mm a")}`;
  return format(d, "MMM d, h:mm a");
}

export function formatRelative(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return formatDistanceToNow(d, { addSuffix: true });
}

export function formatPercent(value: number): string {
  return `${Math.round(value)}%`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function getSeverityColor(severity: string): string {
  switch (severity) {
    case "CRITICAL": return "text-red-400";
    case "ERROR": return "text-red-400";
    case "WARNING": return "text-yellow-400";
    case "INFO": return "text-blue-400";
    default: return "text-gray-400";
  }
}

export function getSeverityBg(severity: string): string {
  switch (severity) {
    case "CRITICAL": return "bg-red-500/10 border-red-500/30";
    case "ERROR": return "bg-red-500/10 border-red-500/30";
    case "WARNING": return "bg-yellow-500/10 border-yellow-500/30";
    case "INFO": return "bg-blue-500/10 border-blue-500/30";
    default: return "bg-gray-500/10 border-gray-500/30";
  }
}

export function getVendorColor(vendor: string): string {
  switch (vendor) {
    case "WYZE": return "text-blue-400";
    case "NEST": return "text-orange-400";
    case "GOVEE": return "text-purple-400";
    case "KASA": return "text-teal-400";
    case "MERAKI": return "text-green-400";
    default: return "text-gray-400";
  }
}

export function getVendorBadgeColor(vendor: string): string {
  switch (vendor) {
    case "WYZE": return "bg-blue-500/20 text-blue-300 border-blue-500/30";
    case "NEST": return "bg-orange-500/20 text-orange-300 border-orange-500/30";
    case "GOVEE": return "bg-purple-500/20 text-purple-300 border-purple-500/30";
    case "KASA": return "bg-teal-500/20 text-teal-300 border-teal-500/30";
    case "MERAKI": return "bg-green-500/20 text-green-300 border-green-500/30";
    default: return "bg-gray-500/20 text-gray-300 border-gray-500/30";
  }
}

export function getStatusColor(isOnline: boolean): string {
  return isOnline ? "text-green-400" : "text-red-400";
}

export function getHealthStatusColor(status: string): string {
  switch (status) {
    case "HEALTHY": return "text-green-400";
    case "DEGRADED": return "text-yellow-400";
    case "ERROR": return "text-red-400";
    default: return "text-gray-400";
  }
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "…";
}

export function getHolidayRecommendation(): { name: string; colors: string[] } | null {
  const today = new Date();
  const month = today.getMonth() + 1;
  const day = today.getDate();

  if (month === 12 && day >= 1 && day <= 26) {
    return { name: "Christmas", colors: ["#dc2626", "#16a34a", "#fbbf24"] };
  }
  if (month === 10 && day >= 15 && day <= 31) {
    return { name: "Halloween", colors: ["#f97316", "#7c3aed", "#000000"] };
  }
  if (month === 7 && day >= 1 && day <= 7) {
    return { name: "Fourth of July", colors: ["#dc2626", "#ffffff", "#1d4ed8"] };
  }
  if (month === 11 && day >= 20 && day <= 30) {
    return { name: "Thanksgiving", colors: ["#f97316", "#b45309", "#fbbf24"] };
  }
  return null;
}
