import { Project } from './project';
import { ProjectStatus } from './project-status';

export const projects: Project[] = [
  {
    id: '1',
    name: 'Alpha Platform',
    status: ProjectStatus.ACTIVE,
    budget: 50000,
    createdAt: new Date('2024-01-15T10:00:00.000Z').toISOString(),
  },
  {
    id: '2',
    name: 'Beta Integration',
    status: ProjectStatus.PLANNED,
    budget: 25000,
    createdAt: new Date('2024-02-01T14:30:00.000Z').toISOString(),
  },
];