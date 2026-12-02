/** A proposal was accepted only when Web3Forms says so. HTTP 200 alone is not enough. */
export async function web3FormsAccepted(response: Response): Promise<boolean> {
  if (!response.ok) return false;
  try {
    const body: unknown = await response.json();
    if (!body || typeof body !== 'object') return false;
    return (body as { success?: unknown }).success === true;
  } catch {
    return false;
  }
}

export function newSubmissionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return `sub-${Date.now().toString(36)}-${Math.random().toString(16).slice(2)}`;
}
