import { useState } from 'react';
import Toggle from '../Toggle/Toggle.jsx';

export default function ThemedSection({ title, children }) {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="rounded-2xl bg-slate-200 p-5 transition-colors dark:bg-slate-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
          <Toggle checked={dark} onChange={setDark} label={dark ? 'Темна секція' : 'Світла секція'} />
        </div>
        {children}
      </div>
    </div>
  );
}
