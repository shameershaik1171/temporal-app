import { Worker } from '@temporalio/worker';
import * as activities from './activities/tasks.activity';

async function runWorker() {
  const taskQueue = process.env.TEMPORAL_TASK_QUEUE || 'task-queue';
  const worker = await Worker.create({
    workflowsPath: require.resolve('./workflows'),
    activities,
    taskQueue,
  });

  await worker.run();

  console.log('Worker created in CRUD', worker);
  console.log('taskQueue in CRUD taskQueue', taskQueue || 'task-queue');
}

runWorker().catch((err) => {
  console.error(err);
  process.exit(1);
});
