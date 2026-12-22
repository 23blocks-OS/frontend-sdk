import { describe, it, expect, vi, afterEach } from 'vitest';
import { createHttpTransport } from '@23blocks/transport-http';
import { createAuthService } from '../../../packages/block-authentication/src/lib/services/auth.service';

const request = { email: 'a@b.c', password: 'secret', passwordConfirmation: 'secret' };

function setup(status: number, error: Record<string, string>) {
  const fetchMock = vi.fn().mockImplementation(async () =>
    new Response(JSON.stringify({ errors: [error] }), {
      status,
      headers: { 'content-type': 'application/json' },
    })
  );
  vi.stubGlobal('fetch', fetchMock);
  const transport = createHttpTransport({
    baseUrl: 'https://auth.example.com',
    retry: { maxRetries: 2, initialDelay: 1, maxDelay: 1, backoffMultiplier: 1 },
  });
  return { fetchMock, auth: createAuthService(transport, { apiKey: 'test' }) };
}

afterEach(() => vi.unstubAllGlobals());

describe('auth.signUp when the tenant has no user role', () => {
  it('sends one request and keeps the code and translated message from Auth', async () => {
    const detail = 'El registro no está disponible para esta aplicación.';
    const { fetchMock, auth } = setup(503, { code: 'GW-REG-503', detail });
    await expect(auth.signUp(request)).rejects.toMatchObject({
      name: 'BlockErrorException',
      code: 'GW-REG-503',
      status: 503,
      message: detail,
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
