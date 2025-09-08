import { TaskState } from "../components/Task";
import { RootState } from "./store";

const getTasksInOrder = (state: RootState) => {
  const tasksInOrder = [
    ...state.taskbox.tasks.filter((t) => t.state === TaskState.TASK_PINNED),
    ...state.taskbox.tasks.filter((t) => t.state !== TaskState.TASK_PINNED),
  ];
  const filteredTasks = tasksInOrder.filter(
    (t) => t.state === TaskState.TASK_INBOX || t.state === TaskState.TASK_PINNED
  );
  return filteredTasks;
}

const getTaskBox = (state: RootState) => state.taskbox

export { getTasksInOrder, getTaskBox };
