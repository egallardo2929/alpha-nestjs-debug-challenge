import { IsNotEmpty, IsNumber, IsOptional, IsEnum, Min, MinLength } from 'class-validator';
import { ProjectStatus } from '../types/project-status';

export class CreateProjectDto {
  @IsNotEmpty()
  @MinLength(3)
  name!: string;

  @IsOptional()
  @IsEnum(ProjectStatus)
  status?: ProjectStatus;

  @IsOptional()
  @IsNumber()
  @Min(0)
  budget?: number;
}
