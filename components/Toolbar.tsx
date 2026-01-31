
import React from 'react';
import { Tool } from '../types';

interface ToolbarProps {
  activeTool: Tool;
  setTool: (tool: Tool) => void;
  color: string;
  setColor: (color: string) => void;
  width: number;
  setWidth: (width: number) => void;
  undo: () => void;
  redo: () => void;
  exportPng: () => void;
}

const tools: { id: Tool; icon: string; label: string }[] = [
  { id: 'pen', icon: 'fa-pen', label: 'Pen' },
  { id: 'rect', icon: 'fa-square', label: 'Rectangle' },
  { id: 'circle', icon: 'fa-circle', label: 'Circle' },
  { id: 'line', icon: 'fa-minus', label: 'Line' },
  { id: 'eraser', icon: 'fa-eraser', label: 'Eraser' },
];

const colors = ['#000000', '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6'];

const Toolbar: React.FC<ToolbarProps> = ({
  activeTool,
  setTool,
  color,
  setColor,
  width,
  setWidth,
  undo,
  redo,
  exportPng
}) => {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 p-3 glass rounded-2xl shadow-2xl z-50">
      {/* Tool Groups */}
      <div className="flex items-center gap-1 pr-2 border-r border-slate-200">
        {tools.map((t) => (
          <button
            key={t.id}
            onClick={() => setTool(t.id)}
            title={t.label}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
              activeTool === t.id ? 'bg-blue-600 text-white' : 'hover:bg-slate-100 text-slate-600'
            }`}
          >
            <i className={`fa-solid ${t.icon}`}></i>
          </button>
        ))}
      </div>

      {/* Colors */}
      <div className="flex items-center gap-1.5 px-2 border-r border-slate-200">
        {colors.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            className={`w-6 h-6 rounded-full border-2 transition-transform ${
              color === c ? 'border-slate-800 scale-125' : 'border-transparent hover:scale-110'
            }`}
            style={{ backgroundColor: c }}
          />
        ))}
        <input 
            type="color" 
            value={color} 
            onChange={(e) => setColor(e.target.value)}
            className="w-6 h-6 rounded-full border-none p-0 bg-transparent cursor-pointer overflow-hidden"
        />
      </div>

      {/* Stroke Width */}
      <div className="flex items-center gap-2 px-2 border-r border-slate-200">
        <select 
          value={width}
          onChange={(e) => setWidth(Number(e.target.value))}
          className="bg-transparent text-sm font-medium text-slate-600 focus:outline-none"
        >
          <option value={2}>S</option>
          <option value={5}>M</option>
          <option value={10}>L</option>
          <option value={20}>XL</option>
        </select>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 pl-2">
        <button onClick={undo} className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-slate-100 text-slate-600 transition-all">
          <i className="fa-solid fa-undo"></i>
        </button>
        <button onClick={redo} className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-slate-100 text-slate-600 transition-all">
          <i className="fa-solid fa-redo"></i>
        </button>
        <button onClick={exportPng} className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-slate-100 text-slate-600 transition-all" title="Export as PNG">
          <i className="fa-solid fa-download"></i>
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
