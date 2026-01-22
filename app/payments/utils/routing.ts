type RouteParams = Record<string, string | string[] | undefined>;

export const PAYMENTS_HOME_PATH = "/";

export function getPaymentIdFromParams(params: unknown): string | null {
  if (!params || typeof params !== "object") {
    return null;
  }

  const rawId = (params as RouteParams).id;

  if (typeof rawId === "string") {
    const normalized = rawId.trim();
    return normalized.length > 0 ? normalized : null;
  }

  if (Array.isArray(rawId)) {
    const first = rawId.find((value) => value.trim().length > 0);
    return first ? first.trim() : null;
  }

  return null;
}

export function buildPaymentPath(id: string) {
  return `/${encodeURIComponent(id)}`;
}
