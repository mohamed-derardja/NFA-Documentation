'use client';

import React from 'react';
import { Book, Users, Settings, Code, PlayCircle } from 'lucide-react';

const Sidebar = () => {
  return (
    <nav className="w-72 bg-white h-screen fixed p-8 border-r border-gray-200 overflow-y-auto top-0 left-0 shadow-sehatak z-10">
      <div className="text-xl font-black text-sehatak-teal mb-8 flex items-center gap-3">
        <div className="bg-sehatak-gradient p-2 rounded-xl text-white">
          <Book size={24} />
        </div>
        <span>SEHATAK NFA</span>
      </div>
      <div className="flex flex-col space-y-2">
        <a href="#overview" className="flex items-center px-4 py-3 text-slate-500 hover:text-sehatak-teal hover:bg-slate-50 rounded-xl transition-all font-medium">
          <Book className="w-5 h-5 mr-3" /> Overview
        </a>
        <a href="#team" className="flex items-center px-4 py-3 text-slate-500 hover:text-sehatak-teal hover:bg-slate-50 rounded-xl transition-all font-medium">
          <Users className="w-5 h-5 mr-3" /> Team
        </a>
        <a href="#logic" className="flex items-center px-4 py-3 text-slate-500 hover:text-sehatak-teal hover:bg-slate-50 rounded-xl transition-all font-medium">
          <Settings className="w-5 h-5 mr-3" /> Logic & Formula
        </a>
        <a href="#source-code" className="flex items-center px-4 py-3 text-slate-500 hover:text-sehatak-teal hover:bg-slate-50 rounded-xl transition-all font-medium">
          <Code className="w-5 h-5 mr-3" /> Source Code
        </a>
        <a href="#demo-container" className="flex items-center px-4 py-3 text-slate-500 hover:text-sehatak-teal hover:bg-slate-50 rounded-xl transition-all font-medium">
          <PlayCircle className="w-5 h-5 mr-3" /> Live Web Demo
        </a>
      </div>
    </nav>
  );
};

export default Sidebar;
