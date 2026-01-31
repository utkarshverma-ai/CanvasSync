
import React from 'react';
import { UserPresence } from '../types';

interface CollaboratorsProps {
  users: UserPresence[];
  onInvite: () => void;
}

const Collaborators: React.FC<CollaboratorsProps> = ({ users, onInvite }) => {
  return (
    <div className="fixed top-6 right-6 flex flex-col items-end gap-3 z-50">
      <div className="flex -space-x-2">
        {users.map((user) => (
          <div
            key={user.id}
            title={`${user.name} ${user.isMe ? '(You)' : ''}`}
            className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white shadow-md relative group"
            style={{ backgroundColor: user.color }}
          >
            {user.name.charAt(0).toUpperCase()}
            <div className="absolute top-12 right-0 bg-slate-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap">
              {user.name} {user.isMe && '(Me)'}
            </div>
          </div>
        ))}
        <button 
          onClick={onInvite}
          className="w-10 h-10 rounded-full border-2 border-white bg-blue-600 flex items-center justify-center text-white shadow-md hover:bg-blue-700 transition-colors z-10"
          title="Invite collaborators"
        >
          <i className="fa-solid fa-plus text-xs"></i>
        </button>
      </div>
      
      <div className="glass px-3 py-1.5 rounded-full text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
        {users.length} Active {users.length === 1 ? 'Editor' : 'Editors'}
      </div>
    </div>
  );
};

export default Collaborators;
