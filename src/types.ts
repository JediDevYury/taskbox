import { TaskState } from "./components/Task";

export type TaskData = {
  id: string;
  title: string;
  state: TaskState;
};