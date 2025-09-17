import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * A utility function to merge Tailwind CSS classes.
 * @param inputs The classes to merge.
 * @returns The merged class string.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
