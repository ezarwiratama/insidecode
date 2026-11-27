import { ApiError } from "../middleware/error";

const DEFAULT_TIMEOUT_MS = 5_000;

/**
 * Prevent a missing or unreachable database from holding a request open.
 * Prisma's TCP connection attempts can otherwise outlive the client timeout.
 */
export async function withTimeout<T>(
  operation: Promise<T>,
  timeoutMs = DEFAULT_TIMEOUT_MS,
): Promise<T> {
  let timeout: ReturnType<typeof setTimeout> | undefined;

  const deadline = new Promise<never>((_, reject) => {
    timeout = setTimeout(() => {
      reject(
        new ApiError(
          503,
          "Database belum merespons. Pastikan Supabase aktif dan konfigurasi DATABASE_URL sudah benar.",
        ),
      );
    }, timeoutMs);
  });

  try {
    return await Promise.race([operation, deadline]);
  } finally {
    if (timeout) clearTimeout(timeout);
  }
}
