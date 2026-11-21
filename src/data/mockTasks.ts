import type { Task } from '../api/types';

export const mockTasks: Task[] = [
  { id: 1, projectId: 1, title: 'Maquette du board', description: 'Dessiner les 3 colonnes', status: 'DONE', priority: 'MEDIUM', assigneeId: 1, dueDate: '2026-11-10', createdAt: '2026-11-01T09:00:00Z' },
  { id: 2, projectId: 1, title: 'Configurer Tailwind v4', description: 'Plugin Vite et import CSS', status: 'DONE', priority: 'LOW', assigneeId: 2, dueDate: null, createdAt: '2026-11-02T10:00:00Z' },
  { id: 3, projectId: 1, title: 'Composant TaskCard', description: 'Carte avec titre, description et priorité', status: 'DOING', priority: 'HIGH', assigneeId: 1, dueDate: '2026-11-15', createdAt: '2026-11-05T14:30:00Z' },
  { id: 4, projectId: 1, title: 'Composant Column', description: 'Colonne réutilisable avec children', status: 'DOING', priority: 'MEDIUM', assigneeId: 3, dueDate: '2026-12-05', createdAt: '2026-11-06T08:15:00Z' },
  { id: 5, projectId: 1, title: 'Badge En retard', description: 'Afficher si dueDate est dépassée', status: 'TODO', priority: 'HIGH', assigneeId: null, dueDate: '2026-11-12', createdAt: '2026-11-07T11:00:00Z' },
  { id: 6, projectId: 1, title: 'Compteur par colonne', description: 'Nombre de tâches par statut', status: 'TODO', priority: 'MEDIUM', assigneeId: 2, dueDate: '2026-12-20', createdAt: '2026-11-08T16:45:00Z' },
  { id: 7, projectId: 1, title: 'État vide', description: 'Message Aucune tâche', status: 'TODO', priority: 'LOW', assigneeId: null, dueDate: null, createdAt: '2026-11-09T09:30:00Z' },
  { id: 8, projectId: 1, title: 'README avec capture', description: 'Ajouter une capture du board', status: 'TODO', priority: 'LOW', assigneeId: 1, dueDate: '2026-12-31', createdAt: '2026-11-10T13:00:00Z' },
];