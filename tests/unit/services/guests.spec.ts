import { describe, it, expect, vi } from 'vitest';
import type { Transport } from '@23blocks/contracts';
import { createGuestsService } from '../../../packages/block-authentication/src/lib/services/guests.service';

const UID = '123e4567-e89b-42d3-a456-426614174000';
const doc = { data: { id: '1', type: 'Guest', attributes: { unique_id: 'g1', user_unique_id: UID, access_token: 'guest-jwt' } } };

function setup() {
  const transport = { post: vi.fn().mockResolvedValue(doc), put: vi.fn().mockResolvedValue(doc), get: vi.fn().mockResolvedValue(doc) };
  return { transport, guests: createGuestsService(transport as unknown as Transport, { apiKey: 'test' }) };
}
const sent = (call: unknown[]) => JSON.parse(JSON.stringify(call[1]));

describe('guests service', () => {
  it('create resumes by uniqueId and returns the guest token', async () => {
    const { transport, guests } = setup();
    const g = await guests.create({ uniqueId: 'g1' });
    expect(transport.post.mock.calls[0][0]).toBe('/guests');
    expect(sent(transport.post.mock.calls[0])).toEqual({ guest: { unique_id: 'g1' } });
    expect(g.accessToken).toBe('guest-jwt');
  });

  it('update uses PUT /guests/:userUniqueId', async () => {
    const { transport, guests } = setup();
    await guests.update(UID, { name: 'Ana' });
    expect(transport.put.mock.calls[0][0]).toBe(`/guests/${UID}`);
    expect(sent(transport.put.mock.calls[0])).toEqual({ guest: { name: 'Ana' } });
  });

  it('authenticate posts to /guests/:userUniqueId/auth', async () => {
    const { transport, guests } = setup();
    await guests.authenticate(UID);
    expect(transport.post.mock.calls[0][0]).toBe(`/guests/${UID}/auth`);
  });

  it('convert uses PUT, not POST', async () => {
    const { transport, guests } = setup();
    await guests.convert(UID, { email: 'a@b.c' });
    expect(transport.post).not.toHaveBeenCalled();
    expect(transport.put.mock.calls[0][0]).toBe(`/guests/${UID}/convert`);
    expect(sent(transport.put.mock.calls[0])).toEqual({ guest: { email: 'a@b.c' } });
  });
});
