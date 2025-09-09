
import Task, { TaskState } from './Task';

import { useDispatch, useSelector } from 'react-redux';

import { updateTaskState, AppDispatch } from '../lib/store';
import { getTasksInOrder, getTaskBox } from '../lib/selectors';

export default function TaskList() {
  const {status} = useSelector(getTaskBox);
  const tasksInOrder = useSelector(getTasksInOrder);
  const dispatch = useDispatch<AppDispatch>();

  const pinTask = (value: string) => {
    // We're dispatching the Pinned event back to our store
    dispatch(updateTaskState({ id: value, newTaskState: TaskState.TASK_PINNED }));
  };
  const archiveTask = (value: string) => {
    // We're dispatching the Archive event back to our store
    dispatch(updateTaskState({ id: value, newTaskState: TaskState.TASK_ARCHIVED }));
  };
  
  const events = {
    onPinTask: pinTask,
    onArchiveTask: archiveTask,
  };

  const LoadingRow = (
    <div className="h-12 w-full bg-white flex items-center leading-4 pl-4">
      <span className="mr-4 w-3 h-3 animate-glow bg-gray-200 text-transparent inline-block" />
      <span className="glow-text">
        <span className="animate-glow bg-gray-200 text-transparent inline-block">Loading</span>{' '}
        <span className="animate-glow bg-gray-200 text-transparent inline-block">cool</span>{' '}
        <span className="animate-glow bg-gray-200 text-transparent inline-block">state</span>
      </span>
    </div>
  );
  if (status === 'loading') {
    return (
      <div className="relative bg-white min-h-[288px]" data-testid="loading" key={"loading"}>
        {LoadingRow}
        {LoadingRow}
        {LoadingRow}
        {LoadingRow}
        {LoadingRow}
        {LoadingRow}
      </div>
    );
  }
  if (tasksInOrder.length === 0) {
    return (
      <div className="relative bg-white min-h-[288px]" key={"empty"} data-testid="empty">
        <div className="absolute top-[45%] right-0 left-0 w-auto h-auto -translate-y-1/2 text-center">
          <span className="icon-check text-[48px] leading-[56px] text-brand block" />
          <p className="text-base leading-6 font-extrabold text-slate-700">You have no tasks</p>
          <p className="text-sm leading-5 text-slate-700">Sit back and relax</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-white min-h-[288px]" data-testid="success" key="success">
      {tasksInOrder.map((task, index) => (
        <Task
          key={task.id}
          task={task}
          isFirst={index === 0}
          {...events}
        />
      ))}
    </div>
  );
}