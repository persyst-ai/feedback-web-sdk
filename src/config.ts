/** URL de base par défaut de l’API Nest Persyst (sans slash final). */
export const PERSYST_API_BASE_URL = 'https://api.persyst.ai'

/**
 * Base effective : `apiBaseUrl` du provider si fourni, sinon la prod.
 * Indispensable en local, où le front tape une API sur un autre port et où
 * la prod refuserait le preflight CORS de l’origine `localhost`.
 */
export const resolveApiBaseUrl = (apiBaseUrl?: string): string => {
  const trimmed = apiBaseUrl?.trim()

  return (trimmed || PERSYST_API_BASE_URL).replace(/\/+$/, '')
}

export const MOBILE_FEEDBACK_PATH = '/ingest/mobile-feedback'
export const MOBILE_FEEDBACK_CONFIG_PATH = '/ingest/mobile-feedback/config'
