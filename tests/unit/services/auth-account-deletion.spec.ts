import { describe, it, expect, vi } from 'vitest';
import type { Transport } from '@23blocks/contracts';
import { createAuthService } from '../../../packages/block-authentication/src/lib/services/auth.service';

function setup() {
  const transport = {
    delete: vi.fn().mockResolvedValue(undefined),
    put: vi.fn().mockResolvedValue({ data: { id: '1', type: 'users', attributes: { email: 'a@b.c' } } }),
  };
  return { transport, auth: createAuthService(transport as unknown as Transport, { apiKey: 'test' }) };
}

describe('auth.deleteAccount', () => {
  it('sends only the password for an account with one', async () => {
    const { transport, auth } = setup();
    await auth.deleteAccount({ password: 'secret', anonymizeAfterGracePeriod: true });
    expect(transport.delete).toHaveBeenCalledWith('/me', { body: { password: 'secret' } });
  });

  it('sends no body for a passwordless account', async () => {
    const { transport, auth } = setup();
    await auth.deleteAccount();
    expect(transport.delete).toHaveBeenCalledWith('/me', undefined);
  });
});

describe('auth.completeAccountRecovery', () => {
  it('sends no password fields for a passwordless account', async () => {
    const { transport, auth } = setup();
    await auth.completeAccountRecovery({ recoveryToken: 'tok' });
    const body = JSON.parse(JSON.stringify(transport.put.mock.calls[0][1]));
    expect(transport.put.mock.calls[0][0]).toBe('/users/recover');
    expect(body).toEqual({ recovery_token: 'tok' });
  });
});
