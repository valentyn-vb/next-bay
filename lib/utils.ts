import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export async function getErrorMessage(res: Response, fallback: string) {
  try {
    const body = (await res.json()) as Partial<ApiError>;
    if (body?.message) {
      return Array.isArray(body.message)
        ? body.message.join(", ")
        : body.message;
    }
  } catch {
    // body wasn't JSON; fall through to the generic message
  }
  return fallback;
}

// export function fetchAPI;

export interface ApiError {
  message: string | string[];
  error?: string;
  statusCode: number;
}
