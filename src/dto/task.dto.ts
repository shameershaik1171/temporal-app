/* eslint-disable @typescript-eslint/no-unsafe-call */
import { ApiProperty } from '@nestjs/swagger';
import { IsArray, ArrayNotEmpty, IsString } from 'class-validator';

export class TasksDto {
  @ApiProperty({
    type: [String],
    example: ['task-A', 'task-B', 'task-C'],
    description: 'List of task names',
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  tasks: string[];
}
