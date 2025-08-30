/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import axios from 'axios';
import 'dotenv/config';

const BASE_URL = `${process.env.BASE_URL}`;

export async function createTasks(tasks: string[], workflowId: string) {
  const created = [];
  console.log('BASE_URL', BASE_URL);
  for (const task of tasks) {
    const res = await axios.post(BASE_URL, {
      name: task,
      status: 'pending',
      workflowId,
    });
    created.push(res.data as never);
  }
  console.log('Created tasks:', created);
  return created;
}

export async function completeTasks(tasks: any[]) {
  const updated = [];
  try {
    for (const task of tasks) {
      const { _id, ...rest } = task;

      // Simulate failure for task2
      if (task.name === 'task-C') throw new Error('Simulated failure');
      const res = await axios.put(`${BASE_URL}/${_id}`, {
        ...rest,
        status: 'completed',
      });
      updated.push(res.data as never);
      console.log(`Updated task ${_id}`);
    }
    return updated;
  } catch (err) {
    console.error('Update failed, starting rollback...', err);
    // rollback each task safely
    for (const task of tasks) {
      const { _id, ...rest } = task;
      try {
        await axios.put(`${BASE_URL}/${_id}`, {
          ...rest,
          status: 'pending',
        });
        console.log('Rolled back task', _id);
      } catch (rollbackErr) {
        console.error('Rollback failed for task', _id, rollbackErr);
      }
    }
    // throw original error after rollback
    throw err;
  }
}
