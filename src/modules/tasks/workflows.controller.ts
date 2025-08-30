/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Controller, Post, Patch, Param, Body, Get } from '@nestjs/common';
import { ApiTags, ApiBody, ApiParam, ApiResponse } from '@nestjs/swagger';
import { WorkflowsService } from './workflows.service';

@ApiTags('Workflows')
@Controller('workflows')
export class WorkflowsController {
  constructor(private readonly workflowsService: WorkflowsService) {}

  @Post()
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        tasks: {
          type: 'array',
          items: { type: 'string' },
          example: ['task-A', 'task-B', 'task-C'],
        },
      },
      required: ['tasks'],
    },
  })
  @ApiResponse({ status: 201, description: 'Workflow started successfully' })
  async startWorkflow(@Body('tasks') tasks: string[]) {
    return await this.workflowsService.startWorkflow(tasks);
  }

  @Patch(':id/complete')
  @ApiParam({ name: 'id', description: 'Workflow ID' })
  @ApiResponse({ status: 200, description: 'Workflow completed successfully' })
  async completeWorkflow(@Param('id') workflowId: string) {
    return this.workflowsService.completeWorkflow(workflowId);
  }

  @Get(':workflowId')
  async getAllTasksWithWorkflowId(@Param('workflowId') workflowId: string) {
    return this.workflowsService.getAllTasksWithWorkflowId(workflowId);
  }
}
