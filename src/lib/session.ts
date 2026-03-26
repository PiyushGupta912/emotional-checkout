import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

import { cookies } from "next/headers";

const FALLBACK_SECRET = "emotional-checkout-dev-secret-change-me";

function getKey() {
  return createHash("sha256")
    .update(process.env.SESSION_SECRET ?? FALLBACK_SECRET)
    .digest();
}

function encrypt(value: string) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", getKey(), iv);
  const encrypted = Buffer.concat([cipher.update(value, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();

  return Buffer.concat([iv, tag, encrypted]).toString("base64url");
}

function decrypt(value: string) {
  const payload = Buffer.from(value, "base64url");
  const iv = payload.subarray(0, 12);
  const tag = payload.subarray(12, 28);
  const encrypted = payload.subarray(28);
  const decipher = createDecipheriv("aes-256-gcm", getKey(), iv);
  decipher.setAuthTag(tag);

  return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8");
}

export async function setEncryptedCookie<T>(
  name: string,
  payload: T,
  maxAgeSeconds: number,
) {
  const cookieStore = await cookies();
  cookieStore.set(name, encrypt(JSON.stringify(payload)), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: maxAgeSeconds,
  });
}

export async function getEncryptedCookie<T>(name: string) {
  const cookieStore = await cookies();
  const raw = cookieStore.get(name)?.value;

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(decrypt(raw)) as T;
  } catch {
    return null;
  }
}

export async function clearCookie(name: string) {
  const cookieStore = await cookies();
  cookieStore.set(name, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}


