import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { MapPin, Zap, Info, Briefcase, Heart, X } from 'lucide-react';
import { BRAND } from '../constants';

const SwipeCard = ({ job, onSwipe, onDetails }) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-150, 0, 150], [-20, 0, 20]);
  const opacity = useTransform(x, [-180, -120, 0, 120, 180], [0, 1, 1, 1, 0]);
  const bgOverlay = useTransform(x, [-100, 0, 100], ['rgba(239, 68, 68, 0.2)', 'rgba(255, 255, 255, 0)', 'rgba(4, 195, 205, 0.2)']);
  
  const IconComponent = job.icon || Briefcase;

  const handleDragEnd = (event, info) => {
    if (info.offset.x > 80) onSwipe('right');
    else if (info.offset.x < -80) onSwipe('left');
  };

  return (
    <motion.div 
      style={{ x, rotate, opacity }} 
      drag="x" 
      dragConstraints={{ left: 0, right: 0 }} 
      onDragEnd={handleDragEnd} 
      whileTap={{ scale: 0.96 }} 
      className="absolute inset-0 cursor-grab active:cursor-grabbing flex items-center justify-center p-4 z-10"
    >
      <div className="relative w-full h-[480px] bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100 flex flex-col group">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-60" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-teal-50 rounded-full blur-3xl opacity-60" />
        <motion.div style={{ backgroundColor: bgOverlay }} className="absolute inset-0 pointer-events-none z-20 transition-colors" />

        <div className="relative z-30 p-8 flex-1 flex flex-col text-left">
          <div className="flex justify-between items-start mb-6">
            <div className="w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center text-blue-600 border border-slate-50 transition-transform duration-500 group-hover:scale-110">
              <IconComponent size={28} strokeWidth={1.5} />
            </div>
            <span className="px-4 py-1.5 bg-blue-600 text-white text-[10px] font-black rounded-full uppercase tracking-[0.15em] shadow-md shadow-blue-200">
              {job.category}
            </span>
          </div>

          <div className="flex-1">
            <h3 className="text-2xl font-black text-slate-800 leading-[1.1] mb-3 group-hover:text-blue-600 transition-colors">
              {job.title}
            </h3>
            <div className="flex flex-col gap-2 mt-4 text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-blue-400" />
                <span className="text-xs font-bold">{job.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap size={14} className="text-teal-400" />
                <span className="text-xs font-bold">{job.modality}</span>
              </div>
            </div>

            <div className="mt-6 border-l-4 border-slate-100 pl-4">
               <p className="text-xs text-slate-500 leading-relaxed font-medium line-clamp-3">
                 {job.description}
               </p>
            </div>
          </div>
          
          <div className="mt-auto relative">
             <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-teal-500 rounded-[2rem] blur-lg opacity-20 group-hover:opacity-30 transition-opacity" />
             <div className="relative bg-white border border-slate-100 p-5 rounded-[2rem] flex justify-between items-center shadow-sm">
                <div>
                  <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest mb-1">Presupuesto</p>
                  <p className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500">
                    {job.payment}
                  </p>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); onDetails(); }} 
                  className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-lg active:scale-90 hover:bg-black transition-all"
                >
                  <Info size={22} />
                </button>
             </div>
          </div>
        </div>
        
        <div className="absolute top-1/2 left-4 -translate-y-1/2 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none">
           <X size={60} className="text-red-500" />
        </div>
        <div className="absolute top-1/2 right-4 -translate-y-1/2 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none">
           <Heart size={60} className="text-teal-500" />
        </div>
      </div>
    </motion.div>
  );
};

export default SwipeCard;