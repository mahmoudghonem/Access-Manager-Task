import { TOKEN_STATUSES } from "./constants";

export type TokenStatus = (typeof TOKEN_STATUSES)[number];

export interface Token {
  id: string;
  serviceName: string;
  token: string; // masked version returned by default
  expiryDate: string; // ISO 8601 date string
  status: TokenStatus;
}

// Full token shape stored server-side (never sent unless explicitly requested)
export interface TokenRecord extends Token {
  rawToken: string;
}
