import { useState, useRef, useEffect } from "react";
import Card from "./Card";
import Input from "./Input";
import type { TaskManagementFormProps } from "../interfaces/data.interfaces";

const priorities = [
  { label: "🟢 Low Priority", value: "low" },
  { label: "🟡 Medium Priority", value: "medium" },
  { label: "🔴 High Priority", value: "high" },
];

const statuses = [
  { label: "⏳ Pending", value: "pending" },
  { label: "🚀 Expired", value: "expired" },
  { label: "✅ Completed", value: "completed" },
];

const TaskManagementForm: React.FC<TaskManagementFormProps> = ({
  search,
  setSearch,
  priority,
  setPriority,
  status,
  setStatus,
}) => {
  const [openPriority, setOpenPriority] = useState(false);
  const [openStatus, setOpenStatus] = useState(false);

  const priorityRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (priorityRef.current && !priorityRef.current.contains(event.target as Node)) {
        setOpenPriority(false);
      }
      if (statusRef.current && !statusRef.current.contains(event.target as Node)) {
        setOpenStatus(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (value: string) => {
    setSearch(value);
  };

  const handleSelectPriority = (value: string) => {
    setPriority(value);
    setOpenPriority(false);
  };

  const handleSelectStatus = (value: string) => {
    setStatus(value);
    setOpenStatus(false);
  };

  return (
    <Card className="p-6 mb-8 shadow-xl bg-white rounded-2xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">👋 Welcome to Task Manager</h2>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Search Tasks</label>
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <Input
            type="text"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search by title, description..."
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl bg-gray-50 
                       focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 
                       outline-none transition-all duration-200 text-gray-900 placeholder-gray-500
                       hover:border-gray-400 hover:bg-white"
          />
        </div>
      </div>

  
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-3">Filters</label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <div ref={priorityRef} className="relative">
            <button
              onClick={() => setOpenPriority(!openPriority)}
              className="w-full px-4 py-3 text-left bg-gray-50 border border-gray-300 rounded-xl 
                         flex justify-between items-center hover:border-gray-400 focus:ring-4 
                         focus:ring-indigo-100 focus:border-indigo-500 transition-all duration-200"
            >
              {priority ? priorities.find(p => p.value === priority)?.label : "All Priorities"}
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {openPriority && (
              <ul className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-auto">
                {priorities.map((p) => (
                  <li
                    key={p.value}
                    className="px-4 py-2 hover:bg-indigo-100 cursor-pointer"
                    onClick={() => handleSelectPriority(p.value)}
                  >
                    {p.label}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div ref={statusRef} className="relative">
            <button
              onClick={() => setOpenStatus(!openStatus)}
              className="w-full px-4 py-3 text-left bg-gray-50 border border-gray-300 rounded-xl 
                         flex justify-between items-center hover:border-gray-400 focus:ring-4 
                         focus:ring-indigo-100 focus:border-indigo-500 transition-all duration-200"
            >
              {status ? statuses.find(s => s.value === status)?.label : "All Statuses"}
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {openStatus && (
              <ul className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-auto">
                {statuses.map((s) => (
                  <li
                    key={s.value}
                    className="px-4 py-2 hover:bg-indigo-100 cursor-pointer"
                    onClick={() => handleSelectStatus(s.value)}
                  >
                    {s.label}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {(priority || status || search) && (
        <div className="mb-4">
          <button
            onClick={() => {
              setSearch("");
              setPriority("");
              setStatus("");
            }}
            className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-gray-600 
                       bg-gray-100 rounded-full hover:bg-gray-200 transition-colors duration-200
                       border border-gray-200 hover:border-gray-300"
          >
            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            Clear Filters
          </button>
        </div>
      )}
    </Card>
  );
};

export default TaskManagementForm;