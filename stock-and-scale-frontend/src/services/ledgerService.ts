// ledgerService.ts — Tamper-Evident Transaction Ledger
//
// Each transaction's hash is genuinely computed with SHA-256 (via the
// browser's SubtleCrypto API) over the transaction payload + previous
// transaction's hash, forming a real hash chain — not a cosmetic fake.

export const GENESIS_HASH = '0000000000000000000000000000000000000000000000000000000000000';

export interface LedgerPayload {
  transactionId: string;
  listingId: string;
  farmerId: string;
  millId: string;
  finalPrice: number;
  totalValue: number;
  createdAt: string;
}

async function sha256Hex(input: string): Promise<string> {
  const enc = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', enc);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function computeLedgerHash(payload: LedgerPayload, previousHash: string): Promise<string> {
  const canonical = JSON.stringify(payload) + '|' + previousHash;
  return sha256Hex(canonical);
}

export async function verifyLedgerEntry(
  payload: LedgerPayload,
  previousHash: string,
  claimedHash: string
): Promise<boolean> {
  const recomputed = await computeLedgerHash(payload, previousHash);
  return recomputed === claimedHash;
}

export function shortHash(hash: string, len = 12): string {
  if (!hash) return '';
  return `${hash.slice(0, len)}...${hash.slice(-6)}`;
}
