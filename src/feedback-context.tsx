import { createContext, useContext } from 'react'

export interface FeedbackContextValue {
  readonly open: boolean
  readonly setOpen: (open: boolean) => void
}

export const FeedbackContext = createContext<FeedbackContextValue | null>(null)

export const usePersystFeedback = (): FeedbackContextValue => {
  const ctx = useContext(FeedbackContext)
  if (!ctx) {
    throw new Error('usePersystFeedback must be used within PersystFeedbackProvider')
  }
  return ctx
}

/**
 * Variante non bloquante : renvoie `null` hors provider (ou quand `apiKey` est
 * absent et que le widget n’est donc pas monté). À utiliser pour un déclencheur
 * custom que l’app rend inconditionnellement.
 */
export const usePersystFeedbackOptional = (): FeedbackContextValue | null =>
  useContext(FeedbackContext)
