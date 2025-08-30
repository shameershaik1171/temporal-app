/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  proxyActivities,
  defineSignal,
  setHandler,
} from '@temporalio/workflow';

const { createTasks, completeTasks } = proxyActivities<
  typeof import('../activities')
>({
  startToCloseTimeout: '1 minute',
  retry: {
    maximumAttempts: 1, // only try once, no retries
  },
});

// Define a signal to trigger completion
export const completeWorkflowSignal = defineSignal<[void]>('completeWorkflow');

export async function taskWorkflow(tasks: string[], workflowId: string) {
  // Step 1: create tasks in crudcrud
  const created = await createTasks(tasks, workflowId);

  // Keep tasks in memory (workflow state)
  let result: any[] = [];

  // Step 2: Wait for signal to complete tasks
  await new Promise<void>((resolve, reject) => {
    setHandler(completeWorkflowSignal, async () => {
      try {
        result = await completeTasks(created);
        resolve(); // ✅ success, workflow can now finish
      } catch (err) {
        reject(new Error(`Rollback executed: ${err}`)); // workflow fails
      }
    });
  });

  // Step 3: Once signal handler resolves, workflow ends
  return {
    workflowId,
    status: 'completed',
    tasks: result,
  };
}
