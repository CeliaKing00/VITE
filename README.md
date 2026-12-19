# TaskFlow Teams — jalons J1 à J4 et J5 (questions 1 et 2)

Application Kanban React + TypeScript avec API locale JSON Server.

## Installation et démarrage

Prérequis : Node.js et npm.

```bash
npm install
npm run dev:all
```

Ouvre l'adresse Vite affichée dans le terminal (habituellement `http://localhost:5173`). Le script lance le site et l'API avec `json-server-auth` sur `http://localhost:3001`.

L'adresse de l'API est définie par `VITE_API_URL` dans `.env.local`.

Le board s'ouvre directement sur `/projects/1`. Les fonctions des jalons précédents, dont le tri des tâches par priorité, restent disponibles.
