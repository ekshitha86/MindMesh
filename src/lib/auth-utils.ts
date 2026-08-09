// ─── Mock JWT utilities ───────────────────────────────────────────────────────
// These simulate JWT behavior using base64. Replace with real JWT library + backend later.

const SECRET = "nexus-ai-academy-secret-2026";

function btoa64(str: string): string {
  return btoa(encodeURIComponent(str));
}

function atob64(str: string): string {
  return decodeURIComponent(atob(str));
}

export function createToken(payload: Record<string, unknown>, expiresInMs: number): string {
  const now = Date.now();
  const tokenPayload = { ...payload, iat: now, exp: now + expiresInMs };
  const header = btoa64(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = btoa64(JSON.stringify(tokenPayload));
  const sig = btoa64(`${header}.${body}.${SECRET}`);
  return `${header}.${body}.${sig}`;
}

export function verifyToken(token: string): Record<string, unknown> | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const payload = JSON.parse(atob64(parts[1]!));
    if (payload.exp && Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

export function decodeToken(token: string): Record<string, unknown> | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    return JSON.parse(atob64(parts[1]!));
  } catch {
    return null;
  }
}

// ─── Password hashing simulation ─────────────────────────────────────────────
// Uses a simple deterministic hash for demo. Replace with bcrypt in real backend.

export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password + SECRET);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  const computed = await hashPassword(password);
  return computed === hash;
}

// ─── Random code generator ────────────────────────────────────────────────────

export function generateCode(length = 6): string {
  return Array.from({ length }, () => Math.floor(Math.random() * 10)).join("");
}

export function generateId(prefix = ""): string {
  return `${prefix}${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

// ─── Date utilities ───────────────────────────────────────────────────────────

export function toDateString(ts: number): string {
  return new Date(ts).toISOString().split("T")[0]!;
}

export function today(): string {
  return toDateString(Date.now());
}

export function daysBetween(a: string, b: string): number {
  const da = new Date(a).getTime();
  const db = new Date(b).getTime();
  return Math.abs(Math.round((da - db) / 86_400_000));
}
