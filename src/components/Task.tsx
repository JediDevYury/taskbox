export enum TaskState {
  TASK_ARCHIVED = 'TASK_ARCHIVED',
  TASK_INBOX = 'TASK_INBOX',
  TASK_PINNED = 'TASK_PINNED',
}

import { cva, type VariantProps } from 'class-variance-authority';

type TaskData = {
  id: string;
  title: string;
  state: TaskState;
};

type TaskProps = {
  task: TaskData;
  onArchiveTask: (id: string) => void;
  onPinTask: (id: string) => void;
  isFirst?: boolean;
};

const listItemStyles = cva(
  'text-sm leading-5 flex flex-wrap h-12 w-full bg-white transition ease-out duration-150 hover:bg-gradient-to-b hover:from-[#e5f9f7] hover:to-[#f0fffd]',
  {
    variants: {
      bordered: {
        true: 'border-t border-[#f0f9fb]',
        false: '',
      },
      state: {
        [TaskState.TASK_PINNED]: '',
        [TaskState.TASK_INBOX]: '',
        [TaskState.TASK_ARCHIVED]: '',
      },
    },
    defaultVariants: {
      bordered: true,
      state: TaskState.TASK_INBOX,
    },
  }
);

type ListItemVariants = VariantProps<typeof listItemStyles>;

export default function Task({
  task: { id, title, state },
  onArchiveTask,
  onPinTask,
  isFirst,
}: TaskProps) {
  const containerClasses = listItemStyles({
    bordered: !isFirst,
    state,
  } as ListItemVariants);

  return (
    <div className={containerClasses}>
      <label
        htmlFor={`archiveTask-${id}`}
        aria-label={`archiveTask-${id}`}
        className="checkbox inline-block h-12 relative align-middle w-11"
      >
        <input
          type="checkbox"
          disabled={true}
          name="checked"
          id={`archiveTask-${id}`}
          checked={state === TaskState.TASK_ARCHIVED}
          className="invisible"
        />
        <span className="checkbox-custom" onClick={() => onArchiveTask(id)} />
      </label>

      <label
        htmlFor={`title-${id}`}
        aria-label={title}
        className="flex flex-row items-center overflow-hidden text-ellipsis whitespace-nowrap flex-1"
      >
        <input
          type="text"
          value={title}
          readOnly={true}
          name="title"
          id={`title-${id}`}
          placeholder="Input title"
          className={`bg-transparent w-full focus:cursor-text ${
            state === TaskState.TASK_ARCHIVED ? 'text-slate-600 line-through' : ''
          }`}
        />
      </label>
      {state !== TaskState.TASK_ARCHIVED && (
        <button
          className="w-12 h-12 bg-transparent border-0 text-center transition ease-in duration-200 text-gray-200 text-base leading-[3rem] outline-none hover:text-brand active:text-gray-700"
          onClick={() => onPinTask(id)}
          id={`pinTask-${id}`}
          aria-label={`pinTask-${id}`}
          key={`pinTask-${id}`}
        >
          <span className={`icon-star ${state === TaskState.TASK_PINNED ? 'text-brand' : ''}`} />
        </button>
      )}
    </div>
  );
}