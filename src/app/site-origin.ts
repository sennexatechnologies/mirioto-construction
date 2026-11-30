const origin = process.env.SITE_ORIGIN;
export const siteOrigin = origin && /^https?:\/\//.test(origin) ? new URL("/", origin) : undefined;
