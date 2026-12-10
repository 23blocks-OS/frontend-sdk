import { describe, it, expect, vi } from 'vitest';
import type { Transport } from '@23blocks/contracts';
import { createAuthService } from '../../../packages/block-authentication/src/lib/services/auth.service';

describe('auth.refreshToken', () => {
  it('posts to /oauth/token/refresh and reads top-level token fields', async () => {
    const post = vi.fn().mockResolvedValue({
      access_token: 'new-access',
      refresh_token: 'new-refresh',
      token_type: 'Bearer',
      expires_in: 7200,
    });
    const auth = createAuthService({ post } as unknown as Transport, { apiKey: 'test' });

    const result = await auth.refreshToken({ refreshToken: 'old-refresh' });

    expect(post).toHaveBeenCalledTimes(1);
    expect(post).toHaveBeenCalledWith('/oauth/token/refresh', { refresh_token: 'old-refresh' });
    expect(result).toEqual({
      accessToken: 'new-access',
      refreshToken: 'new-refresh',
      tokenType: 'Bearer',
      expiresIn: 7200,
    });
  });
});
