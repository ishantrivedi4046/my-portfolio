const IS_DEV = process.env.NODE_ENV === "development";

// Project videos are the only content loaded from another address.
const VIDEO_ORIGIN = "https://ishan-trivedi-portfolio.s3.us-east-1.amazonaws.com";

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  // Static pages can't use nonces, so the inline scripts that start Next.js need 'unsafe-inline'.
  `script-src 'self' 'unsafe-inline'${IS_DEV ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  // data: is the blurred placeholder behind the portrait.
  "img-src 'self' data:",
  `media-src 'self' ${VIDEO_ORIGIN}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  headers: async () => [{ source: "/(.*)", headers: SECURITY_HEADERS }],
};

export default nextConfig;
