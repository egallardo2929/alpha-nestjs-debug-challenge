import { HttpException, Injectable, Logger } from '@nestjs/common';
import { ProjectStatus } from './types/project-status';
import { Project } from './types/project';
import { projects as initialProjects } from './types/database';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService {
  private readonly projects: Project[] = [...initialProjects];
  private readonly logger = new Logger(ProjectsService.name);

  findAll(): Project[] {
    return this.projects;
  }

  findOne(id: string): Project {
    const project = this.projects.find((p) => p.id === id);
    if (!project) {
      throw new HttpException(`Project with id ${id} not found`, 404);
    }
    this.logger.log(`Project found: ${project.name}`);
    return project;
  }

  create(dto: CreateProjectDto): Project {
    try {
      const project: Project = {
        id: String(this.projects.length + 1),
        name: dto.name,
        status: dto.status ?? ProjectStatus.PLANNED,
        budget: dto.budget ?? 0,
        createdAt: new Date().toISOString(),
      };

      this.projects.push(project);
      this.logger.log(`Project created: ${project.name}`);
      return project;
    } catch (err) {
      throw new HttpException(`Failed to create project`, 400);
    }
  }

  update(id: string, dto: UpdateProjectDto): Project {
    const project = this.projects.find((p) => p.id === id);
    if (!project) {
      throw new HttpException(`Project with id ${id} not found`, 404);
    }

    if (dto.name !== undefined) project.name = dto.name;
    if (dto.status !== undefined) project.status = dto.status;
    if (dto.budget !== undefined) project.budget = dto.budget;
    this.logger.log(`Project updated: ${project.name}`);
    return project;
  }

  remove(id: string): void {
    const projectIndex = this.projects.findIndex((p) => p.id === id);
    if (projectIndex === -1) {
      throw new HttpException(`Project with id ${id} not found`, 404);
    }

    this.logger.log(`Project removed: ${this.projects[projectIndex].name}`);
    this.projects.splice(projectIndex, 1);
  }
}
