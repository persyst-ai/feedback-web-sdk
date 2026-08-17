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
 * Non-throwing variant: returns `null` outside the provider (or when `apiKey`
 * is missing, so the widget is not mounted). Use it for a custom trigger the
 * host app renders unconditionally.
 */
export const usePersystFeedbackOptional = (): FeedbackContextValue | null =>
  useContext(FeedbackContext)
