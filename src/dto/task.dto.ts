import { ApiProperty } from '@nestjs/swagger';

export class CreateTasksDto {
  @ApiProperty({ isArray: true, example: ['task-A', 'task-B', 'task-C'] })
  tasks: string[];
}

export class CreateTasksResponseDto {
  @ApiProperty()
  _id: string;

  @ApiProperty()
  tasks: Array<{ name: string; status: string }>;
}
