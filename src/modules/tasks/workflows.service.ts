/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { getTemporalClient } from 'src/temporal/client';
import { taskWorkflow } from 'src/temporal/workflows';
import 'dotenv/config';

const BASE_URL = `${process.env.BASE_URL}`;
console.log('BASE_URL in service:', BASE_URL);
@Injectable()
export class WorkflowsService {
  async startWorkflow(tasks: string[]) {
    const client = await getTemporalClient();
    const workflowId = `wf-${Date.now()}`;

    await client.workflow.start(taskWorkflow, {
      taskQueue: process.env.TEMPORAL_TASK_QUEUE || 'task-queue',
      workflowId,
      args: [tasks, workflowId],
    });

    return {
      workflowId,
      status: 'started',
    };
  }

  async completeWorkflow(workflowId: string) {
    const client = await getTemporalClient();
    const handle = client.workflow.getHandle(workflowId);

    // Signal workflow to complete tasks
    await handle.signal('completeWorkflow');
    return {
      workflowId,
      status: 'completion signal sent',
    };
  }

  async getAllTasksWithWorkflowId(workflowId: string) {
    console.log('Fetching tasks for workflowId:', workflowId, BASE_URL);
    const response = await axios.get(`${BASE_URL}`);
    const allTasks = response.data;
    if (!allTasks) {
      return {};
    }
    // Filter tasks belonging to the given workflowId
    const tasks = allTasks.filter((task) => task.workflowId === workflowId);

    return tasks;
  }
}
