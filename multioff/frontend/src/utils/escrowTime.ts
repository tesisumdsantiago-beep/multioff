export const ESCROW_DURATION_MS = 24 * 60 * 60 * 1000;

export function getEscrowRemainingTime(escrowCreatedAt: string | Date) {
  const createdAt = new Date(escrowCreatedAt).getTime();
  const now = Date.now();

  const diff = ESCROW_DURATION_MS - (now - createdAt);

  if (diff <= 0) {
    return {
      expired: true,
      hours: 0,
      minutes: 0,
      ms: 0,
    };
  }

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor(
    (diff % (1000 * 60 * 60)) / (1000 * 60)
  );

  return {
    expired: false,
    hours,
    minutes,
    ms: diff,
  };
}
