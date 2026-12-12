import { describe, it, expect, vi } from 'vitest';
import type { Transport } from '@23blocks/contracts';
import { createAgentRegistrationsService } from '../../../packages/block-authentication/src/lib/services/agent-registrations.service';

const ID = '123e4567-e89b-42d3-a456-426614174000';
const ISSUER = 'https://auth.example.com/acme';

describe('agentRegistrations oidcIssuer', () => {
  const post = vi.fn().mockResolvedValue({
    data: { attributes: { unique_id: ID, name: 'bot', status: 'pending', oidc_issuer: ISSUER, token_endpoint: 'https://auth.example.com/acme/oauth/token', user_code: 'ABCD-EFGH' } },
  });
  const svc = createAgentRegistrationsService({ post } as unknown as Transport);

  it('is returned by request()', async () => {
    const r = await svc.request({ name: 'bot', ampAddress: 'a', ampFingerprint: 'f', ampPublicKey: 'k' });
    expect(r.oidcIssuer).toBe(ISSUER);
    expect(r.userCode).toBe('ABCD-EFGH');
  });

  it('oidcIssuer and tokenEndpoint are returned by status()', async () => {
    const r = await svc.status(ID, { fingerprint: 'f' });
    expect(r.oidcIssuer).toBe(ISSUER);
    expect(r.tokenEndpoint).toBe('https://auth.example.com/acme/oauth/token');
  });
});
