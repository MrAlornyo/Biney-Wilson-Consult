import crypto from 'crypto';
import type { NextFunction, Request, Response } from 'express';
import { db } from './db';

const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

interface AdminAuthRow {
  id: number;
  password_hash: string;
  salt: string;
  claimed_at: string;
}

export function getAuthStatus(): { envPasscodeConfigured: boolean; claimed: boolean } {
  const envPasscodeConfigured = Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
  const row = db.prepare('SELECT id FROM admin_auth WHERE id = 1').get() as { id: number } | undefined;
  return {
    envPasscodeConfigured,
    claimed: Boolean(row),
  };
}

export function claimFirstRunPassword(password: string): { ok: boolean; error?: string } {
  const status = getAuthStatus();
  if (status.envPasscodeConfigured) {
    return { ok: false, error: 'An administrator passcode is configured in environment settings.' };
  }
  if (status.claimed) {
    return { ok: false, error: 'Administrator access has already been claimed.' };
  }
  if (typeof password !== 'string' || password.length < 8) {
    return { ok: false, error: 'Password must be at least 8 characters long.' };
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');

  const result = db
    .prepare(
      'INSERT OR IGNORE INTO admin_auth (id, password_hash, salt, claimed_at) VALUES (1, ?, ?, datetime(\'now\'))'
    )
    .run(derived, salt);

  if (result.changes === 0) {
    return { ok: false, error: 'Administrator access has already been claimed.' };
  }
  return { ok: true };
}

export function verifyAdminPassword(password: string): boolean {
  if (typeof password !== 'string' || password.length === 0) return false;

  const envPasscode = process.env.ADMIN_PASSCODE?.trim();
  if (envPasscode) {
    const a = Buffer.from(password, 'utf8');
    const b = Buffer.from(envPasscode, 'utf8');
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  }

  const row = db.prepare('SELECT * FROM admin_auth WHERE id = 1').get() as AdminAuthRow | undefined;
  if (!row) return false;

  const derived = crypto.scryptSync(password, row.salt, 64);
  const stored = Buffer.from(row.password_hash, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

export function issueAdminToken(): string {
  const payload = {
    role: 'admin',
    exp: Date.now() + TOKEN_TTL_MS,
    nonce: crypto.randomBytes(8).toString('hex'),
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAdminToken(token: string | undefined): boolean {
  if (!token || !token.includes('.')) return false;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return false;

  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  const a = Buffer.from(sig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    if (payload.role !== 'admin' || typeof payload.exp !== 'number') return false;
    return payload.exp > Date.now();
  } catch {
    return false;
  }
}

export function extractBearerToken(req: Request): string | undefined {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return undefined;
  return header.slice('Bearer '.length).trim();
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req);
  if (!verifyAdminToken(token)) {
    res.status(401).json({ error: 'Authorised administrator session required.' });
    return;
  }
  next();
}
