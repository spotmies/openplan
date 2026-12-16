/**
 * Internal test pages (/test-video, /test-rover-anatomy) exist for local work. They 404 in production builds
 * unless ENABLE_TEST_PAGES=true is set (e.g. on QA), so they never reach the public site or search engines.
 */
export const TEST_PAGES_ENABLED = process.env.NODE_ENV !== "production" || process.env.ENABLE_TEST_PAGES === "true";
