import crypto from 'crypto';

const ALGORITHM = 'aes-256-gcm';

const ENCRYPTION_KEY = process.env.CREDENTIALS_ENCRYPTION_KEY;

if (!ENCRYPTION_KEY) {
  throw new Error('CREDENTIALS_ENCRYPTION_KEY is not defined in .env');
}

const KEY = Buffer.from(ENCRYPTION_KEY, 'hex');

export interface EncryptedPayload {
  content: string;
  iv: string;
  tag: string;
}

/**
 * Cifra texto sensible (login o contraseña)
 */
export function encrypt(text: string): EncryptedPayload {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(ALGORITHM, KEY, iv);

  const encrypted = Buffer.concat([
    cipher.update(text, 'utf8'),
    cipher.final(),
  ]);

  const tag = cipher.getAuthTag();

  return {
    content: encrypted.toString('hex'),
    iv: iv.toString('hex'),
    tag: tag.toString('hex'),
  };
}

/**
 * Descifra texto sensible
 */
export function decrypt(payload: EncryptedPayload): string {
  const decipher = crypto.createDecipheriv(
    ALGORITHM,
    KEY,
    Buffer.from(payload.iv, 'hex')
  );

  decipher.setAuthTag(Buffer.from(payload.tag, 'hex'));

  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(payload.content, 'hex')),
    decipher.final(),
  ]);

  return decrypted.toString('utf8');
}
