
import React from 'react';

interface InputGroupProps {
  label: string;
  name: string;
  value: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  unit: string;
  icon: string;
}

const InputGroup: React.FC<InputGroupProps> = ({ label, name, value, onChange, unit, icon }) => {
  return (
    <div className="flex flex-col">
      <label htmlFor={name} className="mb-2 font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-2">
        <i className={`${icon} text-sky-500`}></i>
        {label}
      </label>
      <div className="flex">
        <input
          type="number"
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          step="0.1"
          min="0"
          required
          className="w-full p-3 bg-slate-100 dark:bg-slate-700 border-l border-t border-b border-slate-300 dark:border-slate-600 rounded-l-md focus:outline-none focus:ring-2 focus:ring-sky-500 transition-shadow"
        />
        <span className="inline-flex items-center px-3 rounded-r-md border-t border-r border-b border-slate-300 dark:border-slate-600 bg-slate-200 dark:bg-slate-600 text-slate-600 dark:text-slate-300 text-sm">
          {unit}
        </span>
      </div>
    </div>
  );
};

export default InputGroup;
