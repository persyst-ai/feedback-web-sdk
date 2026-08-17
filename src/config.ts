/** Default base URL of the Persyst Nest API (no trailing slash). */
export const PERSYST_API_BASE_URL = 'https://api.persyst.ai'

/**
 * Effective base: the provider's `apiBaseUrl` when given, production otherwise.
 * Required locally, where the front end talks to an API on another port and
 * production would reject the CORS preflight from a `localhost` origin.
 */
export const resolveApiBaseUrl = (apiBaseUrl?: string): string => {
  const trimmed = apiBaseUrl?.trim()

  return (trimmed || PERSYST_API_BASE_URL).replace(/\/+$/, '')
}

export const MOBILE_FEEDBACK_PATH = '/ingest/mobile-feedback'
export const MOBILE_FEEDBACK_CONFIG_PATH = '/ingest/mobile-feedback/config'
