import { TokenRecord } from "./types";

function mask(raw: string): string {
  if (raw.length <= 8) return "••••••••";
  return raw.slice(0, 4) + "••••••••" + raw.slice(-4);
}

// In-memory mock data — resets on server restart
export const tokens: TokenRecord[] = [
  {
    id: "tok_1",
    serviceName: "GitHub",
    rawToken: "ghp_x8Kz4QpLm2Nv7Yb3Rd9Wa3f9",
    token: "",
    expiryDate: "2026-04-15T00:00:00.000Z",
    status: "active",
  },
  {
    id: "tok_2",
    serviceName: "Slack",
    rawToken: "xoxb-1234567890-abcdefgh7d2e",
    token: "",
    expiryDate: "2026-01-10T00:00:00.000Z",
    status: "expired",
  },
  {
    id: "tok_3",
    serviceName: "AWS",
    rawToken: "AKIAIOSFODNN7EXAMPLEQ4NB",
    token: "",
    expiryDate: "2026-06-01T00:00:00.000Z",
    status: "active",
  },
  {
    id: "tok_4",
    serviceName: "Stripe",
    rawToken: "sk_live_51HG4kLm9Zt3QwXymP8x",
    token: "",
    expiryDate: "2025-11-20T00:00:00.000Z",
    status: "expired",
  },
  {
    id: "tok_5",
    serviceName: "GitHub",
    rawToken: "ghp_r7Jm2Kp5Nw8Qv3Xt6Yok9z1",
    token: "",
    expiryDate: "2026-03-01T00:00:00.000Z",
    status: "revoked",
  },
  {
    id: "tok_6",
    serviceName: "Vercel",
    rawToken: "vrcl_Bx9Kp3Nm7Qr2Wt5Yzt5hj",
    token: "",
    expiryDate: "2026-05-20T00:00:00.000Z",
    status: "active",
  },
  {
    id: "tok_7",
    serviceName: "Slack",
    rawToken: "xoxb-9876543210-zyxwvutp2rm",
    token: "",
    expiryDate: "2026-07-15T00:00:00.000Z",
    status: "active",
  },
  {
    id: "tok_8",
    serviceName: "AWS",
    rawToken: "AKIAI44QH8DHBEXAMPLEW8LD",
    token: "",
    expiryDate: "2025-09-30T00:00:00.000Z",
    status: "expired",
  },
  {
    id: "tok_9",
    serviceName: "Stripe",
    rawToken: "sk_live_82JK7mNp4Qw6Rt9XynR3v",
    token: "",
    expiryDate: "2026-08-10T00:00:00.000Z",
    status: "active",
  },
  {
    id: "tok_10",
    serviceName: "Datadog",
    rawToken: "ddtk_Lm3Np7Qr9Wt2Xz5Bky6qw",
    token: "",
    expiryDate: "2026-02-28T00:00:00.000Z",
    status: "revoked",
  },
];

// Initialize masked tokens
tokens.forEach((t) => {
  t.token = mask(t.rawToken);
});
