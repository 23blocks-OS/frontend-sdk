export interface AgentRegistration {
  uniqueId: string;
  name: string;
  ampAddress: string;
  ampFingerprint: string;
  ampPublicKey: string;
  keyAlgorithm: string;
  description?: string;
  status: 'pending' | 'approved' | 'rejected' | 'suspended';
  roleId?: number;
  companyUrlId?: string;
  companyName?: string;
  companyUniqueId?: string;
  /**
   * Tenant OIDC issuer URL, returned by request() and status() (Auth PR #197).
   * The agent signs its proof of possession over this value, not over the URL it called:
   * store it and use it when requesting an AID token.
   */
  oidcIssuer?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

/** RFC 8628 authorization fields — only present in the request() response, never in admin answers */
export interface AgentRegistrationResponse extends AgentRegistration {
  /** URL for admin to approve in browser */
  authorizationUrl?: string;
  /** Human-readable code for manual entry (XXXX-XXXX format) */
  userCode?: string;
  /** Seconds until the code expires (default 86400) */
  expiresIn?: number;
  /** Recommended polling interval in seconds (default 5) */
  interval?: number;
  /** Token endpoint URL for the agent to exchange credentials */
  tokenEndpoint?: string;
}

/** status() poll answer: also carries the token endpoint, refreshed on every poll */
export interface AgentRegistrationStatus extends AgentRegistration {
  /** Token endpoint URL. Take it from the poll answer too; it may first appear after approval. */
  tokenEndpoint?: string;
}

export interface RequestAgentRegistrationData {
  name: string;
  ampAddress: string;
  ampFingerprint: string;
  ampPublicKey: string;
  keyAlgorithm?: string;
  description?: string;
}

export interface ApproveAgentRegistrationData {
  roleId?: number;
}

export interface AgentRegistrationStatusRequest {
  fingerprint: string;
}
