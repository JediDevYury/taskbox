
import { useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { AppDispatch, fetchTasks } from '../lib/store';

import TaskList from "./TaskList";
import { getTaskBox } from '../lib/selectors';

export default function InboxScreen() {
  const dispatch = useDispatch<AppDispatch>();
  // We're retrieving the error field from our updated store
  const { error } = useSelector(getTaskBox);
  // The useEffect triggers the data fetching when the component is mounted
  useEffect(() => {
    dispatch(fetchTasks());
  }, []);

  if (error) {
    return (
      <div className="min-h-screen bg-white">
        <div className="absolute top-[45%] right-0 left-0 w-auto h-auto -translate-y-1/2 text-center">
          <span className="icon-face-sad text-[48px] leading-[56px] text-brand block" />
          <p className="text-base leading-6 font-extrabold text-slate-700">Oh no!</p>
          <p className="text-sm leading-5 text-slate-700">Something went wrong</p>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-[#d3edf4] py-6 px-5 text-center md:text-left">
        <h1 className="text-xl leading-6 cursor-pointer whitespace-nowrap font-extrabold text-brand-dark inline-block align-top max-w-full overflow-hidden text-ellipsis">Taskbox</h1>
      </nav>
      <TaskList />
    </div>
  );
}

