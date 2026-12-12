import type { Transport, PageResult, ListParams } from '@23blocks/contracts';
import { assertUuid } from '@23blocks/contracts';
import type { JsonApiDocument } from '@23blocks/jsonapi-codec';
import { decodeOne, decodeMany, decodePageResult } from '@23blocks/jsonapi-codec';
import type {
  Guest,
  MagicLink,
  RefreshToken,
  UserDevice,
  TenantUser,
  MailTemplate,
  CreateMagicLinkRequest,
  RegisterDeviceRequest,
  CreateGuestRequest,
  UpdateGuestRequest,
  ConvertGuestRequest,
} from '../types/index.js';
import {
  guestMapper,
  magicLinkMapper,
  refreshTokenMapper,
  userDeviceMapper,
  tenantUserMapper,
  mailTemplateMapper,
} from '../mappers/index.js';
import type { AuthenticationBlockConfig } from '../authentication.block.js';

/**
 * Guests service interface
 */
/**
 * Guest tokens carry the claim `token_type: "guest"`. Treat such a token as a guest,
 * never as a signed-in user. Guest routes take the guest's `userUniqueId`, not its `uniqueId`.
 *
 * Create, update and authenticate reject a guest that was converted to (or is linked to)
 * a registered user with 403 GW-GST-403 (`linked_to_user`): sign the person in to their
 * account instead.
 */
export interface GuestsService {
  /**
   * @deprecated Auth has no route to list guests (GET /guests); this call fails.
   */
  list(params?: ListParams): Promise<PageResult<Guest>>;

  /**
   * Get a guest and record the visit (GET /guests/:user_unique_id). Needs a token.
   * @param userUniqueId - The guest's `userUniqueId`
   */
  get(userUniqueId: string): Promise<Guest>;

  /**
   * Create a guest, or resume one by `uniqueId` (POST /guests). API key only.
   * Auth no longer matches an existing guest by email.
   * @returns The guest with `accessToken` (a guest token).
   */
  create(request?: CreateGuestRequest): Promise<Guest>;

  /**
   * Update a guest (PUT /guests/:user_unique_id). Needs a token.
   * @param userUniqueId - The guest's `userUniqueId`
   * @returns The guest with a new `accessToken` (a guest token).
   */
  update(userUniqueId: string, request: UpdateGuestRequest): Promise<Guest>;

  /**
   * Get a new guest token when the old one expired (POST /guests/:user_unique_id/auth). API key only.
   * @param userUniqueId - The guest's `userUniqueId`
   * @returns The guest with a new `accessToken` (a guest token).
   */
  authenticate(userUniqueId: string): Promise<Guest>;

  /**
   * @deprecated Auth has no route to track a visit (POST /guests/track); this call fails. Use `get()`.
   */
  track(): Promise<Guest>;

  /**
   * Link a guest to a newly registered user (PUT /guests/:user_unique_id/convert).
   * Call it with the new user's token: a guest token, or an already converted guest, answers 403.
   * @param userUniqueId - The guest's `userUniqueId`
   */
  convert(userUniqueId: string, request?: ConvertGuestRequest): Promise<Guest>;
}

function guestBody(request: CreateGuestRequest | UpdateGuestRequest | ConvertGuestRequest = {}) {
  const r = request as CreateGuestRequest;
  return {
    guest: {
      unique_id: r.uniqueId,
      email: r.email,
      username: r.username,
      name: r.name,
      payload: r.payload,
    },
  };
}

/**
 * Magic links service interface
 */
export interface MagicLinksService {
  /**
   * List magic links
   */
  list(params?: ListParams): Promise<PageResult<MagicLink>>;

  /**
   * Create a magic link
   */
  create(request: CreateMagicLinkRequest): Promise<MagicLink>;

  /**
   * Validate a magic link token
   */
  validate(token: string): Promise<MagicLink>;
}

/**
 * Refresh tokens service interface
 */
export interface RefreshTokensService {
  /**
   * List refresh tokens for the current user
   */
  list(params?: ListParams): Promise<PageResult<RefreshToken>>;

  /**
   * Revoke all refresh tokens for current user
   */
  revokeAll(): Promise<void>;

  /**
   * Revoke all refresh tokens except current
   */
  revokeOthers(): Promise<void>;
}

/**
 * User devices service interface
 */
export interface UserDevicesService {
  /**
   * List devices for current user
   */
  list(params?: ListParams): Promise<PageResult<UserDevice>>;

  /**
   * Register a new device
   */
  register(request: RegisterDeviceRequest): Promise<UserDevice>;

  /**
   * Update device settings
   */
  update(uniqueId: string, request: Partial<RegisterDeviceRequest>): Promise<UserDevice>;
}

/**
 * Tenant users service interface
 */
export interface TenantUsersService {
  /**
   * Get current tenant user context
   */
  current(): Promise<TenantUser>;

  /**
   * List tenant users
   */
  list(params?: ListParams): Promise<TenantUser[]>;
}

/**
 * Mail templates service interface
 */
export interface MailTemplatesService {
  /**
   * List mail templates
   */
  list(params?: ListParams): Promise<PageResult<MailTemplate>>;

  /**
   * Get a mail template by unique ID
   */
  get(uniqueId: string): Promise<MailTemplate>;

  /**
   * Get a mail template by event name
   */
  getByEvent(eventName: string): Promise<MailTemplate>;

  /**
   * Update a mail template
   */
  update(uniqueId: string, template: Partial<MailTemplate>): Promise<MailTemplate>;
}

/**
 * Build filter params for list operations
 */
function buildListParams(params?: ListParams): Record<string, string | number | boolean | string[] | undefined> {
  if (!params) return {};

  const queryParams: Record<string, string | number | boolean | string[] | undefined> = {};

  if (params.page) {
    queryParams['page'] = params.page;
  }
  if (params.perPage) {
    queryParams['records'] = params.perPage;
  }

  if (params.sort) {
    const sorts = Array.isArray(params.sort) ? params.sort : [params.sort];
    queryParams['sort'] = sorts
      .map((s) => (s.direction === 'desc' ? `-${s.field}` : s.field))
      .join(',');
  }

  if (params.filter) {
    for (const [key, value] of Object.entries(params.filter)) {
      queryParams[`filter[${key}]`] = value;
    }
  }

  if (params.include) {
    queryParams['include'] = params.include.join(',');
  }

  return queryParams;
}

/**
 * Create the guests service
 */
export function createGuestsService(
  transport: Transport,
  _config: AuthenticationBlockConfig
): GuestsService {
  return {
    async list(params?: ListParams): Promise<PageResult<Guest>> {
      const response = await transport.get<JsonApiDocument>(
        '/guests',
        { params: buildListParams(params) }
      );
      return decodePageResult(response, guestMapper);
    },

    async get(userUniqueId: string): Promise<Guest> {
      assertUuid(userUniqueId, 'userUniqueId');
      const response = await transport.get<JsonApiDocument>(`/guests/${userUniqueId}`);
      return decodeOne(response, guestMapper);
    },

    async create(request?: CreateGuestRequest): Promise<Guest> {
      const response = await transport.post<JsonApiDocument>('/guests', guestBody(request));
      return decodeOne(response, guestMapper);
    },

    async update(userUniqueId: string, request: UpdateGuestRequest): Promise<Guest> {
      assertUuid(userUniqueId, 'userUniqueId');
      const response = await transport.put<JsonApiDocument>(`/guests/${userUniqueId}`, guestBody(request));
      return decodeOne(response, guestMapper);
    },

    async authenticate(userUniqueId: string): Promise<Guest> {
      assertUuid(userUniqueId, 'userUniqueId');
      const response = await transport.post<JsonApiDocument>(`/guests/${userUniqueId}/auth`, {});
      return decodeOne(response, guestMapper);
    },

    async track(): Promise<Guest> {
      const response = await transport.post<JsonApiDocument>('/guests/track');
      return decodeOne(response, guestMapper);
    },

    async convert(userUniqueId: string, request?: ConvertGuestRequest): Promise<Guest> {
      assertUuid(userUniqueId, 'userUniqueId');
      const response = await transport.put<JsonApiDocument>(
        `/guests/${userUniqueId}/convert`,
        guestBody(request)
      );
      return decodeOne(response, guestMapper);
    },
  };
}

/**
 * Create the magic links service
 */
export function createMagicLinksService(
  transport: Transport,
  _config: AuthenticationBlockConfig
): MagicLinksService {
  return {
    async list(params?: ListParams): Promise<PageResult<MagicLink>> {
      const response = await transport.get<JsonApiDocument>(
        '/magic_links',
        { params: buildListParams(params) }
      );
      return decodePageResult(response, magicLinkMapper);
    },

    async create(request: CreateMagicLinkRequest): Promise<MagicLink> {
      const response = await transport.post<JsonApiDocument>('/magic_links', {
        magic_link: {
          user_unique_id: request.userUniqueId,
          user_email: request.email,
          target_url: request.targetUrl,
          expired_url: request.expiredUrl,
          expires_at: request.expiresInHours ? new Date(Date.now() + request.expiresInHours * 60 * 60 * 1000).toISOString() : undefined,
          description: request.description,
          payload: request.payload,
        },
      });
      return decodeOne(response, magicLinkMapper);
    },

    async validate(token: string): Promise<MagicLink> {
      const response = await transport.post<JsonApiDocument>(
        '/magic_links/validate',
        { token }
      );
      return decodeOne(response, magicLinkMapper);
    },
  };
}

/**
 * Create the refresh tokens service
 */
export function createRefreshTokensService(
  transport: Transport,
  _config: AuthenticationBlockConfig
): RefreshTokensService {
  return {
    async list(params?: ListParams): Promise<PageResult<RefreshToken>> {
      const response = await transport.get<JsonApiDocument>(
        '/refresh_tokens',
        { params: buildListParams(params) }
      );
      return decodePageResult(response, refreshTokenMapper);
    },

    async revokeAll(): Promise<void> {
      await transport.post('/refresh_tokens/revoke_all');
    },

    async revokeOthers(): Promise<void> {
      await transport.post('/refresh_tokens/revoke_others');
    },
  };
}

/**
 * Create the user devices service
 */
export function createUserDevicesService(
  transport: Transport,
  _config: AuthenticationBlockConfig
): UserDevicesService {
  return {
    async list(params?: ListParams): Promise<PageResult<UserDevice>> {
      const response = await transport.get<JsonApiDocument>(
        '/user_devices',
        { params: buildListParams(params) }
      );
      return decodePageResult(response, userDeviceMapper);
    },

    async register(request: RegisterDeviceRequest): Promise<UserDevice> {
      const response = await transport.post<JsonApiDocument>('/users/devices', {
        device: {
          device_type: request.deviceType,
          push_id: request.pushId,
          os_type: request.osType,
          default_device: request.defaultDevice,
          location_enabled: request.locationEnabled,
          notifications_enabled: request.notificationsEnabled,
        },
      });
      return decodeOne(response, userDeviceMapper);
    },

    async update(
      uniqueId: string,
      request: Partial<RegisterDeviceRequest>
    ): Promise<UserDevice> {
      const response = await transport.put<JsonApiDocument>(
        `/users/devices/${uniqueId}`,
        {
          device: {
            device_type: request.deviceType,
            push_id: request.pushId,
            os_type: request.osType,
            default_device: request.defaultDevice,
            location_enabled: request.locationEnabled,
            notifications_enabled: request.notificationsEnabled,
          },
        }
      );
      return decodeOne(response, userDeviceMapper);
    },
  };
}

/**
 * Create the tenant users service
 */
export function createTenantUsersService(
  transport: Transport,
  _config: AuthenticationBlockConfig
): TenantUsersService {
  return {
    async current(): Promise<TenantUser> {
      const response = await transport.get<JsonApiDocument>(
        '/tenant_users/current'
      );
      return decodeOne(response, tenantUserMapper);
    },

    async list(params?: ListParams): Promise<TenantUser[]> {
      const response = await transport.get<JsonApiDocument>(
        '/tenant_users',
        { params: buildListParams(params) }
      );
      return decodeMany(response, tenantUserMapper);
    },
  };
}

/**
 * Create the mail templates service
 */
export function createMailTemplatesService(
  transport: Transport,
  _config: AuthenticationBlockConfig
): MailTemplatesService {
  return {
    async list(params?: ListParams): Promise<PageResult<MailTemplate>> {
      const response = await transport.get<JsonApiDocument>(
        '/mail_templates',
        { params: buildListParams(params) }
      );
      return decodePageResult(response, mailTemplateMapper);
    },

    async get(uniqueId: string): Promise<MailTemplate> {
      assertUuid(uniqueId, 'uniqueId');
      const response = await transport.get<JsonApiDocument>(
        `/mail_templates/${uniqueId}`
      );
      return decodeOne(response, mailTemplateMapper);
    },

    async getByEvent(eventName: string): Promise<MailTemplate> {
      const response = await transport.get<JsonApiDocument>(
        `/mail_templates/by_event/${eventName}`
      );
      return decodeOne(response, mailTemplateMapper);
    },

    async update(uniqueId: string, template: Partial<MailTemplate>): Promise<MailTemplate> {
      assertUuid(uniqueId, 'uniqueId');
      const response = await transport.put<JsonApiDocument>(
        `/mail_templates/${uniqueId}`,
        {
          template: {
            template_name: template.templateName,
            template_html: template.templateHtml,
            template_text: template.templateText,
            from_domain: template.fromDomain,
            from_address: template.fromAddress,
            from_name: template.fromName,
            from_subject: template.fromSubject,
            payload: template.payload,
            preferred_language: template.preferredLanguage,
            provider: template.provider,
          },
        }
      );
      return decodeOne(response, mailTemplateMapper);
    },
  };
}
