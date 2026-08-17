# @persyst/feedback-web

Widget feedback Persyst (React ≥ 18). Bouton flottant → capture / images / vidéo → tâche `specs_todo`.

## Install

```bash
pnpm add @persyst/feedback-web
```

## Usage

```tsx
import { PersystFeedbackProvider } from '@persyst/feedback-web'

<PersystFeedbackProvider apiKey={import.meta.env.VITE_PERSYST_FEEDBACK_KEY}>
  <App />
</PersystFeedbackProvider>
```

### Locale (`fr` | `en`)

Par défaut l’UI est en français. Passe `locale="en"` pour l’anglais :

```tsx
<PersystFeedbackProvider
  apiKey={import.meta.env.VITE_PERSYST_FEEDBACK_KEY}
  locale="en"
>
  <App />
</PersystFeedbackProvider>
```

### Déclencheur custom (sans bouton flottant)

`trigger="none"` supprime le FAB et bascule le panneau en **modale centrée** :
l’ouverture est alors pilotée par l’app via `usePersystFeedback`.

```tsx
<PersystFeedbackProvider apiKey={key} trigger="none">
  <App />
</PersystFeedbackProvider>
```

```tsx
import { usePersystFeedbackOptional } from '@persyst/feedback-web'

const MyButton = () => {
  // `null` hors provider ou quand `apiKey` est absent → on masque le bouton.
  const feedback = usePersystFeedbackOptional()
  if (!feedback) {
    return null
  }

  return <button onClick={() => feedback.setOpen(true)}>Envoyer un feedback</button>
}
```

`usePersystFeedback` est la variante stricte : elle throw hors provider.

### Base URL de l’API (`apiBaseUrl`)

Par défaut le widget tape `https://api.persyst.ai`. En local, pointe-le sur ton
Nest — la prod rejette le preflight CORS d’une origine `localhost` :

```tsx
<PersystFeedbackProvider apiKey={key} apiBaseUrl={import.meta.env.VITE_API_URL}>
  <App />
</PersystFeedbackProvider>
```

La clé d’ingest est liée à un environnement : une clé de prod renvoie `401
AUTH_INVALID_CREDENTIALS` contre une API locale. Crée une clé dédiée depuis
les paramètres du projet (**Clés API**) sur l’environnement visé.

### Niveau de gêne (champ `priority`)

Le widget demande **l’impact pour l’utilisateur** avec quatre niveaux (`Pas trop`, `Pas mal`, `Beaucoup`, `Énormément`).  
Côté API, ces choix sont toujours envoyés dans le champ multipart existant `priority` (`low` | `medium` | `high` | `critical`).

### Contexte utilisateur (user id, email, …)

`context` injecte des paires clé/valeur dans la description de la tâche Persyst (bloc **Contexte**), sans les afficher dans le champ saisi :

```tsx
<PersystFeedbackProvider
  apiKey={import.meta.env.VITE_PERSYST_FEEDBACK_KEY}
  context={() => ({
    'User ID': session.user.id,
    Email: session.user.email ?? '',
  })}
>
  <App />
</PersystFeedbackProvider>
```
