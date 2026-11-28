import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Gộp class có điều kiện và loại class Tailwind trùng nhau
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
