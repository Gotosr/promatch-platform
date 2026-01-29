import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  X, 
  User, 
  Briefcase, 
  Plus, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle, 
  Info, 
  MessageCircle, 
  LogOut,
  Star,
  Search, 
  Check,
  Bell,
  MapPin,
  DollarSign,
  Settings,
  Shield,
  HelpCircle,
  Camera,
  Home,
  PawPrint,
  BookOpen,
  HeartPulse,
  Wrench,
  Package,
  Phone,
  MessageSquare,
  Send,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';

// --- Constantes ---


const BRAND = {
  blue: '#0481ea',
  teal: '#04c3cd',
  gradient: 'linear-gradient(135deg, #0481ea 0%, #04c3cd 100%)',
};

const CATEGORIES = [
  { id: 'hogar', name: 'Servicios del Hogar', icon: Home },
  { id: 'mascotas', name: 'Cuidado de Mascotas', icon: PawPrint },
  { id: 'clases', name: 'Clases y Tutorías', icon: BookOpen },
  { id: 'bienestar', name: 'Bienestar y Salud', icon: HeartPulse },
  { id: 'tecnico', name: 'Soporte Técnico', icon: Wrench },
  { id: 'logistica', name: 'Eventos y Logística', icon: Package },
];

const INITIAL_JOBS = [
  { 
    id: 1, 
    title: 'Plomero para cambiar grifería', 
    category: 'Servicios del Hogar', 
    payment: '$45.000', 
    location: 'Bogotá, Chapinero', 
    modality: 'Presencial',
    description: 'Necesito cambiar la grifería del baño principal. Ya tengo los materiales, solo requiero la mano de obra calificada para instalar el sistema monomando.',
    requirements: 'Experiencia previa demostrable, herramientas propias.',
    icon: Home
  },
  { 
    id: 2, 
    title: 'Paseo de 2 labradores', 
    category: 'Cuidado de Mascotas', 
    payment: '$20.000 / hora', 
    location: 'Medellín, Poblado', 
    modality: 'Presencial',
    description: 'Busco alguien paciente para pasear a Max y Bruno por el parque lineal. Son muy amigables pero tienen mucha energía.',
    requirements: 'Amor por los animales, puntualidad.',
    icon: PawPrint
  },
  { 
    id: 3, 
    title: 'Clase de Inglés Básico', 
    category: 'Clases y Tutorías', 
    payment: '$35.000 / sesión', 
    location: 'Remoto', 
    modality: 'Virtual',
    description: 'Refuerzo escolar para niño de 10 años. Enfoque principal en vocabulario cotidiano y gramática básica para principiantes.',
    requirements: 'Nivel B2 certificado, paciencia.',
    icon: BookOpen
  }
];

const MOCK_CANDIDATES = [
  { id: 101, name: 'Andrés López', rating: 4.8, jobs: 24, match: '98%', photo: 'AL', bio: 'Especialista en mantenimiento del hogar con más de 5 años de experiencia.', skills: ['Plomería', 'Pintura'], reviews: 18 },
  { id: 102, name: 'Mariana Costa', rating: 5.0, jobs: 8, match: '95%', photo: 'MC', bio: 'Estudiante de veterinaria amante de todas las mascotas.', skills: ['Paseo Canino', 'Cuidado de Gatos'], reviews: 6 },
  { id: 103, name: 'Carlos Ruiz', rating: 4.5, jobs: 42, match: '92%', photo: 'CR', bio: 'Profesor de idiomas con metodología dinámica.', skills: ['Inglés', 'Gramática'], reviews: 35 },
];

// --- Sub-componentes ---

const Logo = ({ className = "w-16 h-16", showText = true }) => (
  <div className={`flex items-center justify-center ${className}`}>
    
    <svg 
      id="Capa_1" 
      data-name="Capa 1" 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox={showText ? "0 0 417.56 390.06" : "40 20 340 280"} 
      className="w-full h-full block"
    >
      <defs>
        <linearGradient id="ProMatchGrad" x1="157.05" y1="139.63" x2="248.39" y2="161.82" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0481ea"/>
          <stop offset="1" stopColor="#04c3cd"/>
        </linearGradient>
      </defs>
      <g>
        {/* Isotipo  */}
        <path fill="url(#ProMatchGrad)" d="M369.38,87.39c-4.3,6.4-8.41,12.82-13.25,18.84-8.99,11.2-20.36,22.43-31.31,31.73-3.28,2.78-10.5,9.23-13.93,10.98-.57.29-1.41.86-1.36-.22.05-.88,1.18-4.82,1.68-5.5,27.89-20.85,52.33-50.31,53.43-86.79-.96-.17-.68.15-.92.75-1.61,4.02-2.43,9.06-4.07,13.31-8.29,21.53-24.73,39.22-42.38,53.5-.8.15-.61-.3-.49-.86,3.82-16.81,10.96-34.03,14.84-50.84,3.83-16.6-5.24-32.48-22.38-35.38-11.52-1.95-20.9,4.39-30.67,9.52-33.8,17.72-76.78,45.25-101.92,73.98-.98,1.12-2.14,2.55-2.63,3.97-1.34,1.78-1.14,1.85-1.89,3.77-.01.03-.29.13-.38.38-.04.11.04.26,0,.38-.82.64-.86,1.74-1.13,2.64-.04.11.03.26,0,.38l-.04.12c-.09.24-.23.49-.34,1.01-.03.12.02.26,0,.38,0,.04-.28.12-.38.75-.04.24.03.51,0,.75-1.96,5.28-1.26,12.28,1.13,17.36.03.12-.03.26,0,.38,1.13,4.26,3.87,8.75,7.17,11.7.13.12.23.26.38.38.81,1.02,1.88,2.82,3.38,2.07,5.96-4.15,11.56-8.78,17.03-13.57.2-.21.37-.47.37-.77,0-.9-4.1-4.17-4.92-5.29-4.78-6.47-.09-11.23,4.14-15.86,18.68-20.45,53.9-46.44,81.79-49.95,4.83-.61,8.62-.7,11.83,3.54,2.61,3.45,2,6.2,1.03,10.08-8.11,32.58-19.66,65.07-28.02,97.67-8.45,14.13-16.31,2.75-23.76-4.15-1.55-1.44-10.91-10.26-11.8-10.5-1.75-.48-5.98,4.34-7.47,5.59-3.43,2.88-8.58,6.2-11.51,9.24-.32.33-.76.61-.76,1.15,0,1.58,16.04,14.94,15.84,16.18l-23.38,16.47c-33,19.51-60.1,32.77-98.71,38.51-.66.1-.64-.2-.57.74,35.44,1.86,69.51-8.96,100.92-24.21,4.34-2.11,8.47-4.49,12.7-6.74.57-.3,1.6-.17,1.89-1.13.12-.04.27.04.38,0,2.52-.87,6.45-3.43,8.94-4.84,2.22-1.26,9.4-6.3,11.07-6.7.8-.19,1.87.1,1.47,1.11-.23.57-2.66,2.22-3.35,2.88-.45.43-.68.58-1.13,1.13-.11.13-.28.23-.38.38l-16.87,12.76c-18.38,12.57-38.27,24.6-59,32.91-.4.16-.77.37-1.08.54l-.43.22c-.11.04-.27-.04-.38,0-2.52.97-5.69,1.77-8.31,2.65.02.65-.25.79.47.67,2.3-.4,4.44-.89,6.7-1.43.12-.03.26.03.38,0,.37-.08.94.16,1.13-.38,15.11-2.06,36.79-10.93,50.72-17.42,11.08-5.16,21.71-11.26,32.27-17.38,3.5-1.98,7.36-4.62,10.63-6.72,1.53.65,2.05,1.74,3.27,2.58,8.47,5.79,18.42,4.09,26.18-2,8.1-6.36,8.46-22.96,12.65-31.89,25.3-21.18,49.23-45.99,66.55-74.25,1.62-2.65,3.34-5.54,4.41-8.42-4.83,5.39-9.16,11.2-13.96,16.61-12.84,14.45-31.88,33.12-47.79,43.94-.81.55-2.46,1.76-3.37,1.54l1.32-5.09c25.61-23.4,51.77-48.62,65.56-81.28.92-2.17,2.11-4.88,2.68-7.13.1-.39.58-1.18.09-1.42Z"/>
        <path fill="url(#ProMatchGrad)" d="M113.82,240.64c7.9-.53,18.26-7.06,25.36-10.88,27.2-14.62,58.59-33.32,81.29-54.23.72-.66,1.73-1.43,1.88-2.46,16.44-13.18,34.67-31.01,21.58-53.85-.95-1.66-6.82-9.14-8.26-9.51-1.04-.27-4.67,2.79-5.73,3.58-4.38,3.25-8.41,6.98-12.7,10.35-.29.41-.19.7,0,1.12.82,1.77,4.92,4,6.05,6.8,2.51,6.26-1.28,9.63-5.08,13.79-5.74,6.28-12.3,11.81-18.51,17.54-13.56,10.65-28.01,20.97-44.17,27.36-5.9,2.34-17.36,6.04-23.53,5.83-5.99-.2-10.09-5.32-9.21-11.39,6.46-23.29,13.58-46.42,19.91-69.74l9.14-31.43c2.55-5.88,9.96-7.15,15.14-3.98,6.13,5.35,11.82,11.9,17.99,17.12.87.74,2.36,2.28,3.41,1.92l18.5-15.89c-1.29-2.62-16.46-15.06-16.23-16.19,8.68-6.21,17.69-12.16,26.82-17.75,12.2-7.48,23.4-13.83,35.57-19.16,19.28-8.43,39.24-15.27,60.27-17.86-.43-.63-1.03-.54-1.68-.59-26.31-1.91-56.76,5.89-80.98,15.69-18.57,7.51-36.15,17.15-53.36,27.3-.51-.29-1.22-.74-.84-1.46.23-.43,4.19-3.27,4.99-3.9,19.44-15.29,40.55-29.52,63.29-39.95,6.9-3.17,14.2-5.61,21.01-8.81-1.9-.03-4.54.3-6.51.66-15.23,2.82-32.39,9.13-46.59,15.31-16.6,7.22-32.36,16.32-47.59,26.05-1.1.24-2.69-1.53-3.76-2.13-9.89-5.54-21.09-3.17-28.05,5.59-5.5,5.3-6.53,20.22-9.8,27.38-24.92,20.28-48.01,44.19-65.09,71.55-1.55,2.48-3.44,5.23-4.37,7.89,0,.03-.31.05-.38.38-.02.09-.02.28,0,.38-1.23-.1-1.23,1.95-1.89,2.64.52.51,1.97-1.89,2.26-2.26,16.91-21.4,36.51-41.72,58.77-57.68.67-.48,4.15-3.19,4.65-2.71l-1.72,6.39c-26.04,22.25-52.96,49.69-65.91,82.06-.78,1.96-1.82,4.2-1.82,6.3,2.55-2.52,4.08-6.21,6.11-9.18,10.02-14.69,23.6-28.76,37.12-40.26,4.4-3.75,10.88-9.32,15.7-12.24.47-.29.83-.73,1.47-.61.26.27-1.65,6.23-2.25,6.99-2.3,2.91-10.72,8.17-14.16,11.14-7.91,6.83-15.54,15.62-21.42,24.25-10.64,15.63-17.56,33.67-18.41,52.74.08.11.46-.19.57-.37,1.02-1.81,2.47-9.18,3.48-12,7.55-21.15,22.97-40.43,40.31-54.43.69-.55,4.15-3.53,4.71-3.03l-15.98,55.55c-4,17.74,10.13,35.53,28.62,34.29ZM117.6,92.3c.25.13.25.25,0,.38v-.38Z"/>
        <path fill="#0f172a" d="M51.54,156.09v.38c.25-.13.25-.25,0-.38Z"/>

        {/* Texto "ProMatch" (Condicional) */}
        {showText && (
          <g transform="translate(0, 10)">
            <path fill="#0f172a" d="M0,314.35c0-1.1.88-2.08,2.08-2.08h26.41c13.48,0,24.54,10.96,24.54,24.21s-11.07,24.65-24.43,24.65h-11.5v25.75c0,1.1-.99,2.08-2.08,2.08H2.08c-1.21,0-2.08-.99-2.08-2.08v-72.53ZM27.5,345.14c4.71,0,8.66-3.73,8.66-8.66,0-4.6-3.94-8.11-8.66-8.11h-10.41v16.76h10.41Z"/>
            <path fill="#0f172a" d="M58.18,347.22c0-1.21.99-2.08,2.08-2.08h5.15c1.21,0,1.64.66,1.97,1.31l1.97,4.82c2.19-3.18,6.25-7.23,11.94-7.23,6.03,0,10.3,2.19,8.77,4.71l-5.37,8.77c-.44.77-1.21,1.42-2.41.99-.55-.22-1.64-.55-2.63-.55-3.29,0-5.81,2.52-5.81,6.25v22.68c0,1.31-.66,2.08-2.41,2.08h-11.18c-1.1,0-2.08-.99-2.08-2.08v-39.66Z"/>
            <path fill="#0f172a" d="M114.94,344.04c12.49,0,22.79,10.52,22.79,22.9s-10.3,23.12-22.79,23.12-22.79-10.52-22.79-23.12,10.3-22.9,22.79-22.9ZM114.94,375.92c4.82,0,8.66-4.05,8.66-8.98s-3.83-8.77-8.66-8.77-8.66,3.94-8.66,8.77,3.83,8.98,8.66,8.98Z"/>
            <path fill="#0f172a" d="M155.58,312.92c.11-.99,1.1-1.75,1.97-1.75h1.75c.55,0,1.53.44,1.86,1.1l25.42,47.33h.22l25.42-47.33c.33-.66,1.31-1.1,1.86-1.1h1.75c.88,0,1.86.77,1.97,1.75l12.38,73.63c.22,1.42-.77,2.41-2.08,2.41h-12.93c-.99,0-1.97-.88-2.08-1.75l-4.93-33.86h-.22l-18.41,35.5c-.33.66-1.31,1.21-1.86,1.21h-1.97c-.66,0-1.53-.55-1.86-1.21l-18.52-35.5h-.22l-4.82,33.86c-.11.88-.99,1.75-2.08,1.75h-12.93c-1.31,0-2.3-.99-2.08-2.41l12.38-73.63Z"/>
            <path fill="#0f172a" d="M252.55,360.91c4.93,0,8.44,1.75,8.44,1.75,0-4.27-.66-6.46-5.92-6.46-2.96,0-8.11.77-10.96,1.64-1.64.55-2.41-.66-2.63-2.3l-.99-6.9c-.33-1.86.66-2.63,1.64-2.96.99-.33,8.66-1.64,14.57-1.64,13.59,0,18.52,5.7,18.52,18.63v24.21c0,1.1-.99,2.08-2.08,2.08h-4.82c-.66,0-1.42-.22-1.97-1.42l-1.53-2.96c-2.52,2.3-6.35,5.48-13.26,5.48-8.66,0-15.12-5.81-15.12-14.46s6.14-14.68,16.11-14.68ZM255.4,379.32c2.63,0,4.82-2.19,4.82-4.82-.11-2.52-2.19-4.6-4.82-4.6s-4.71,2.08-4.71,4.6,2.08,4.82,4.71,4.82Z"/>
            <path fill="#0f172a" d="M288.16,359.05h-2.85c-1.1,0-1.97-.99-1.97-2.08v-9.75c0-1.21.88-2.08,1.97-2.08h2.85v-12.16c0-1.1.99-2.08,2.08-2.08h11.72c1.1,0,1.97.99,1.97,2.08v12.16h8.11c1.21,0,2.08.88,2.08,2.08v9.75c0,1.1-.88,2.08-2.08,2.08h-8.11v13.7c0,2.41,1.64,2.63,2.96,2.63,1.53,0,3.18-.55,4.27-.77,1.1-.22,2.08.22,2.41,1.42l2.41,9.09c.22.99-.33,2.19-1.42,2.52,0,0-7.78,2.41-13.26,2.41-8.33,0-13.15-5.26-13.15-15.23v-15.78Z"/>
            <path fill="#0f172a" d="M344.37,344.04c6.9,0,12.27,2.85,16.44,7.89.77.99.44,2.19-.55,3.07l-6.57,6.25c-.55.55-1.86.33-2.41-.22-1.53-1.64-3.83-2.85-6.35-2.85-4.82,0-8.77,4.05-8.77,8.87s3.73,8.88,8.55,8.88c3.83,0,5.7-1.64,7.45-3.4.77-.77,1.75-.99,2.41-.44l6.57,5.7c.99.88,1.53,1.97.77,3.07-4.05,6.14-9.75,9.2-17.64,9.2-12.49,0-23.56-9.86-23.56-23.01s11.18-23.01,23.67-23.01Z"/>
            <path fill="#0f172a" d="M370.12,314.35c0-1.1.99-2.08,2.08-2.08h12.16c1.1,0,2.08.99,2.08,2.08v32.21c3.29-1.64,6.9-2.52,10.19-2.52,13.81,0,20.93,10.85,20.93,23.01v19.83c0,1.1-.99,2.08-2.08,2.08h-11.61c-1.21,0-2.08-.99-2.08-2.08v-20.05c0-4.82-3.18-8.66-8-8.66-3.51,0-7.34,1.97-7.34,8.66v20.05c0,1.42-.55,2.08-2.41,2.08h-11.83c-1.1,0-2.08-.99-2.08-2.08v-72.53Z"/>
          </g>
        )}
      </g>
    </svg>
  </div>
);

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
            <div className="w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center text-blue-600 border border-slate-50 group-hover:scale-110 transition-transform duration-500">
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
                <button onClick={(e) => { e.stopPropagation(); onDetails(); }} className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-lg active:scale-90 transition-all hover:bg-black">
                  <Info size={22} />
                </button>
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// --- Componente Principal ---

export default function App() {
  const [view, setView] = useState('splash'); 
  const [regStep, setRegStep] = useState(1);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [activeJobs, setActiveJobs] = useState(INITIAL_JOBS);
  const [myMatches, setMyMatches] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [userRole, setUserRole] = useState('freelancer'); 
  const [clientJobs, setClientJobs] = useState([{ id: 1, title: 'Plomero urgente', category: 'Servicios del Hogar', status: 'Activa', views: 8 }]);
  const [selectedClientJob, setSelectedClientJob] = useState(null);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [evaluationRating, setEvaluationRating] = useState(0);
  
  const [newJob, setNewJob] = useState({
    category: '', title: '', description: '', budget: '', modality: 'Presencial', location: ''
  });

  const handleSwipe = (direction) => {
    if (activeJobs.length === 0) return;
    const swipedJob = activeJobs[0];
    if (direction === 'right') {
      setMyMatches((prev) => [{ ...swipedJob, status: '¡Match!' }, ...prev]);
    }
    setActiveJobs((prev) => prev.slice(1));
  };

  const publishJob = () => {
    setClientJobs([{ id: Date.now(), title: newJob.title, category: newJob.category, status: 'Activa', views: 0 }, ...clientJobs]);
    setView('client-main');
    setRegStep(1);
    setNewJob({ category: '', title: '', description: '', budget: '', modality: 'Presencial', location: '' });
  };

  const renderView = () => {
    switch (view) {
      case 'splash':
        return (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center animate-in fade-in duration-500 bg-white">
            <Logo className="w-48 h-48 mb-8 drop-shadow-xl" showText={true} />
            <p className="text-slate-500 mb-12 text-sm leading-relaxed max-w-[240px]">Conecta con el mejor talento a un <span className="font-bold text-blue-600 italic">swipe</span> de distancia</p>
            <div className="w-full space-y-3 px-4">
              <button onClick={() => setView('register-steps')} className="w-full text-white font-black py-5 rounded-[1.5rem] shadow-xl shadow-blue-200 active:scale-95 transition-all" style={{ background: BRAND.gradient }}>Registrarse</button>
              <button onClick={() => setView('login')} className="w-full bg-white border-2 border-slate-100 text-slate-700 font-black py-5 rounded-[1.5rem] active:scale-95 transition-all hover:bg-slate-50">Iniciar Sesión</button>
            </div>
          </div>
        );

      case 'login':
        return (
          <div className="p-6 md:p-8 flex flex-col h-full animate-in slide-in-from-bottom-4 duration-300">
            <div className="flex justify-between items-center mb-8">
              <button onClick={() => setView('splash')} className="text-slate-400 p-2 -ml-2 flex items-center hover:text-blue-600 transition-colors"><ChevronLeft size={28} /></button>
              <Logo className="w-12 h-12" showText={false} />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-none text-left">¡Hola!</h2>
            <div className="space-y-4 mt-8 text-left">
              <input type="email" placeholder="Email" className="w-full p-5 bg-slate-50 rounded-2xl border-none outline-none focus:ring-2 transition-all" style={{ '--tw-ring-color': BRAND.blue }} />
              <input type="password" placeholder="Contraseña" className="w-full p-5 bg-slate-50 rounded-2xl border-none outline-none focus:ring-2 transition-all" style={{ '--tw-ring-color': BRAND.blue }} />
            </div>
            <div className="mt-auto space-y-3">
              <button onClick={() => { setUserRole('freelancer'); setView('freelancer-main'); }} className="w-full text-white font-black py-5 rounded-[1.5rem] shadow-lg transition-all" style={{ background: BRAND.gradient }}>Acceder Trabajador</button>
              <button onClick={() => { setUserRole('client'); setView('client-main'); }} className="w-full bg-slate-800 text-white font-black py-5 rounded-[1.5rem] transition-all">Acceder Cliente</button>
            </div>
          </div>
        );

      case 'register-steps':
        return (
          <div className="p-6 md:p-8 flex flex-col h-full">
            <div className="flex items-center mb-8">
              <button onClick={() => { if(regStep > 1) setRegStep(regStep-1); else setView('splash'); }} className="text-slate-400 mr-4 flex items-center"><ChevronLeft size={24} /></button>
              <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full transition-all duration-300" style={{ width: `${(regStep/3)*100}%`, background: BRAND.gradient }}></div></div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {regStep === 1 && (<div className="animate-in fade-in slide-in-from-right duration-300"><h2 className="text-2xl font-black mb-6 tracking-tight text-slate-800">Crea tu cuenta</h2><div className="space-y-4"><input type="email" placeholder="Email" className="w-full p-5 bg-slate-50 rounded-2xl border-none outline-none focus:ring-2 transition-all" style={{ '--tw-ring-color': BRAND.blue }} /><input type="password" placeholder="Contraseña" className="w-full p-5 bg-slate-50 rounded-2xl border-none outline-none focus:ring-2 transition-all" style={{ '--tw-ring-color': BRAND.blue }} /></div></div>)}
              {regStep === 2 && (<div className="animate-in fade-in slide-in-from-right duration-300 text-center"><h2 className="text-2xl font-black mb-8 tracking-tight text-slate-800">Tu Perfil</h2><div className="w-28 h-28 bg-white rounded-full mx-auto mb-6 border-4 border-white shadow-xl flex items-center justify-center font-black text-2xl text-blue-600">JR</div><input type="text" placeholder="Jesus Romero" className="w-full p-5 bg-slate-50 rounded-2xl border-none outline-none font-bold text-center text-lg" /></div>)}
              {regStep === 3 && (<div className="animate-in fade-in slide-in-from-right duration-300 text-center"><h2 className="text-2xl font-black mb-8 tracking-tight text-slate-800">Categorías</h2><div className="grid grid-cols-2 gap-2">{CATEGORIES.map(cat => { const Icon = cat.icon; const isSelected = selectedCategories.includes(cat.name); return (<button key={cat.id} onClick={() => { if(isSelected) setSelectedCategories(selectedCategories.filter(n => n !== cat.name)); else setSelectedCategories([...selectedCategories, cat.name]); }} className="p-5 rounded-[2rem] border-2 transition-all flex flex-col items-center group" style={{ borderColor: isSelected ? BRAND.blue : '#f8fafc', backgroundColor: isSelected ? `${BRAND.blue}08` : '#f8fafc' }}><Icon size={28} strokeWidth={1.5} style={{ color: isSelected ? BRAND.blue : '#94a3b8' }} /><span className="text-[10px] font-black uppercase mt-2 text-slate-500">{cat.name}</span></button>);})}</div></div>)}
            </div>
            <button onClick={() => { if(regStep < 3) setRegStep(regStep + 1); else { setView('freelancer-main'); } }} className="w-full text-white font-black py-5 rounded-[1.5rem] mt-6 shadow-xl active:scale-95 transition-all shadow-blue-100" style={{ background: BRAND.gradient }}>{regStep === 3 ? 'Finalizar' : 'Continuar'}</button>
          </div>
        );

      case 'freelancer-main':
        return (
          <div className="flex flex-col h-full bg-slate-50/50 relative overflow-hidden">
            <div className="p-4 flex justify-between items-center bg-white border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Logo className="w-8 h-8" showText={false} />
                <h2 className="text-xs font-black text-slate-800 tracking-[0.1em] uppercase leading-none">Explorar</h2>
              </div>
              <button style={{ color: BRAND.teal }}><Bell size={18}/></button>
            </div>
            <div className="flex-1 relative overflow-hidden flex flex-col items-center justify-center">
              <div className="w-full h-[530px] relative">
                <AnimatePresence>{activeJobs.length > 0 ? activeJobs.slice(0, 2).reverse().map((job) => (<SwipeCard key={job.id} job={job} onSwipe={handleSwipe} onDetails={() => setSelectedJob(job)} />)) : (<div className="text-center p-8 animate-in fade-in"><div className="w-20 h-20 bg-white rounded-[2rem] shadow-xl flex items-center justify-center mx-auto mb-6"><Search size={32} className="text-slate-200" /></div><h3 className="text-xl font-black text-slate-800">¡Eso es todo!</h3><p className="text-slate-400 text-xs mt-2">No hay más ofertas en tu zona.</p><button onClick={() => setActiveJobs(INITIAL_JOBS)} className="mt-8 text-blue-600 font-black text-[10px] uppercase tracking-widest hover:underline">Refrescar</button></div>)}</AnimatePresence>
              </div>
              {activeJobs.length > 0 && (<div className="mt-4 flex justify-center space-x-12 z-20"><button onClick={() => handleSwipe('left')} className="w-14 h-14 bg-white rounded-full shadow-xl flex items-center justify-center text-red-500 border border-slate-50 active:scale-90 transition-all hover:bg-red-50 shadow-red-50"><X size={28}/></button><button onClick={() => handleSwipe('right')} className="w-14 h-14 bg-white rounded-full shadow-xl flex items-center justify-center active:scale-90 transition-all border border-slate-50 hover:bg-teal-50 shadow-teal-50" style={{ color: BRAND.teal }}><Heart size={28} fill="currentColor" /></button></div>)}
            </div>
            <div className="bg-white border-t border-slate-100 px-8 py-4 flex justify-between items-center z-30">
              <button onClick={() => setView('freelancer-main')} className="flex flex-col items-center" style={{ color: BRAND.blue }}><Briefcase size={22} /><span className="text-[8px] mt-1.5 font-black uppercase tracking-widest">Explorar</span></button>
              <button onClick={() => setView('matches')} className="text-slate-300 flex flex-col items-center hover:text-blue-400 transition-colors"><Heart size={22} /><span className="text-[8px] mt-1.5 font-black uppercase tracking-widest">Matches</span></button>
              <button onClick={() => setView('profile')} className="text-slate-300 flex flex-col items-center hover:text-blue-400 transition-colors"><User size={22} /><span className="text-[8px] mt-1.5 font-black uppercase tracking-widest">Perfil</span></button>
            </div>
          </div>
        );

      case 'matches':
        return (
          <div className="flex flex-col h-full bg-slate-50/50 overflow-hidden">
            <div className="p-4 flex items-center bg-white border-b border-slate-100">
              <button onClick={() => setView('freelancer-main')} className="mr-3 text-slate-400 p-1 flex items-center"><ChevronLeft size={24}/></button>
              <h2 className="text-base font-black text-slate-800 uppercase tracking-tight leading-none text-left">Mis Postulaciones</h2>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {myMatches.map((m, idx) => (
                <div key={idx} className="bg-white p-5 rounded-[2.5rem] shadow-sm border border-slate-100 flex items-center transition-all active:scale-98 text-left">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mr-4 shadow-inner" style={{ backgroundColor: `${BRAND.blue}10`, color: BRAND.blue }}><Briefcase size={24} /></div>
                  <div className="flex-1">
                    <h4 className="font-black text-slate-800 text-sm leading-tight mb-1">{m.title}</h4>
                    <p className="text-xs font-black uppercase tracking-wide" style={{ color: BRAND.blue }}>{m.payment}</p>
                  </div>
                  <span className="px-3 py-1.5 text-[10px] font-black rounded-xl uppercase border shadow-sm ml-2" style={{ color: BRAND.teal, backgroundColor: `${BRAND.teal}10`, borderColor: `${BRAND.teal}30` }}>{m.status}</span>
                </div>
              ))}
              {myMatches.length === 0 && (
                <div className="text-center py-24 text-slate-300">
                  <div className="w-20 h-20 bg-white rounded-[2.5rem] shadow-lg flex items-center justify-center mx-auto mb-6 opacity-30"><Heart size={40} /></div>
                  <p className="text-sm font-black uppercase tracking-widest leading-relaxed">Aún no has tenido<br/>ningún Match</p>
                </div>
              )}
            </div>
            <div className="bg-white border-t border-slate-100 px-8 py-4 flex justify-between items-center z-30">
              <button onClick={() => setView('freelancer-main')} className="text-slate-300 flex flex-col items-center"><Briefcase size={22} /><span className="text-[8px] mt-1.5 font-black uppercase tracking-widest">Explorar</span></button>
              <button onClick={() => setView('matches')} className="flex flex-col items-center" style={{ color: BRAND.blue }}><Heart size={22} /><span className="text-[8px] mt-1.5 font-black uppercase tracking-widest">Matches</span></button>
              <button onClick={() => setView('profile')} className="text-slate-300 flex flex-col items-center hover:text-blue-400 transition-colors"><User size={22} /><span className="text-[8px] mt-1.5 font-black uppercase tracking-widest">Perfil</span></button>
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="flex flex-col h-full bg-slate-50/50 overflow-hidden">
            <div className="p-4 flex justify-between items-center bg-white border-b border-slate-100">
               <div className="flex items-center gap-2">
                 <Logo className="w-8 h-8" showText={false} />
                 <h2 className="text-xs font-black text-slate-800 tracking-[0.1em] uppercase leading-none">Mi Perfil</h2>
               </div>
               <button onClick={() => setView('splash')} className="text-red-500 hover:bg-red-50 p-2 rounded-xl transition-all"><LogOut size={20}/></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <div className="w-28 h-28 bg-white rounded-[2.5rem] border-4 border-white shadow-2xl flex items-center justify-center overflow-hidden text-3xl font-black text-blue-500 shadow-blue-50">JR</div>
                  <button className="absolute bottom-0 right-0 w-10 h-10 bg-blue-600 rounded-2xl border-4 border-white flex items-center justify-center text-white shadow-lg"><Camera size={16} /></button>
                </div>
                <h3 className="text-2xl font-black text-slate-800">Jesus Romero</h3>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <Star size={16} fill="#FFD700" stroke="#FFD700" />
                  <span className="text-sm font-black text-slate-600 tracking-tight">4.9 • Experto</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white p-4 rounded-[1.5rem] shadow-sm border border-slate-100 text-center"><p className="text-xl font-black text-blue-600 leading-none">12</p><p className="text-[9px] font-black text-slate-400 uppercase mt-2 tracking-widest">Gigs</p></div>
                <div className="bg-white p-4 rounded-[1.5rem] shadow-sm border border-slate-100 text-center"><p className="text-xl font-black text-blue-600 leading-none">{myMatches.length}</p><p className="text-[9px] font-black text-slate-400 uppercase mt-2 tracking-widest">Matches</p></div>
                <div className="bg-white p-4 rounded-[1.5rem] shadow-sm border border-slate-100 text-center"><p className="text-xl font-black text-blue-600 leading-none">95%</p><p className="text-[9px] font-black text-slate-400 uppercase mt-2 tracking-widest">Nivel</p></div>
              </div>
              <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm divide-y divide-slate-50 overflow-hidden text-left">
                <button className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-all text-left group">
                   <div className="flex items-center gap-4">
                     <div className="w-11 h-11 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-500 group-hover:text-blue-500 transition-colors"><Settings size={20}/></div>
                     <div><p className="text-sm font-black text-slate-800">Ajustes</p><p className="text-[10px] text-slate-400 font-bold">Tus datos y biografía</p></div>
                   </div>
                   <ChevronRight size={18} className="text-slate-300" />
                </button>
              </div>
            </div>
            <div className="bg-white border-t border-slate-100 px-8 py-4 flex justify-between items-center z-30">
              <button onClick={() => setView(userRole === 'freelancer' ? 'freelancer-main' : 'client-main')} className="text-slate-300 flex flex-col items-center"><Briefcase size={22} /><span className="text-[8px] mt-1.5 font-black uppercase tracking-widest">{userRole === 'freelancer' ? 'Explorar' : 'Dashboard'}</span></button>
              {userRole === 'freelancer' && <button onClick={() => setView('matches')} className="text-slate-300 flex flex-col items-center"><Heart size={22} /><span className="text-[8px] mt-1.5 font-black uppercase tracking-widest">Matches</span></button>}
              <button onClick={() => setView('profile')} className="flex flex-col items-center" style={{ color: BRAND.blue }}><User size={22} /><span className="text-[8px] mt-1.5 font-black uppercase tracking-widest">Perfil</span></button>
            </div>
          </div>
        );

      case 'client-main':
        return (
          <div className="flex flex-col h-full bg-slate-50/50 overflow-hidden">
            <div className="p-6 bg-white border-b border-slate-100 flex justify-between items-center">
               <div className="flex items-center gap-2">
                 <Logo className="w-12 h-12" showText={false} />
                 <h2 className="text-lg font-black tracking-tight leading-none text-slate-800">Panel Cliente</h2>
               </div>
               <button onClick={() => setView('profile')} className="w-10 h-10 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center border border-blue-100 shadow-sm shadow-blue-100"><User size={20}/></button>
            </div>
            <div className="p-6 flex-1 overflow-y-auto">
              <button onClick={() => { setRegStep(1); setView('client-post-job'); }} className="w-full h-40 bg-white border-2 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center shadow-sm hover:shadow-md transition-all active:scale-95 group" style={{ borderColor: `${BRAND.blue}40`, color: BRAND.blue }}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform" style={{ backgroundColor: `${BRAND.blue}15` }}><Plus size={28} strokeWidth={3} /></div>
                <span className="font-black text-[11px] uppercase tracking-[0.2em]">Publicar Trabajo</span>
              </button>
              <div className="mt-10 flex justify-between items-center px-1 mb-4"><span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Gestión Activa</span></div>
              <div className="space-y-4">
                {clientJobs.map((job) => (
                  <button key={job.id} onClick={() => { setSelectedClientJob(job); setView('client-candidates'); }} className="w-full bg-white p-5 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center justify-between transition-all active:scale-98 text-left group">
                    <div className="flex flex-col">
                        <span className="text-[9px] font-black uppercase tracking-widest mb-1" style={{ color: BRAND.teal }}>{job.category}</span>
                        <span className="text-base font-black text-slate-800 group-hover:text-blue-600 transition-colors">{job.title}</span>
                    </div>
                    <div className="text-right flex flex-col items-end">
                        <span className="px-3 py-1 rounded-full text-[9px] font-black uppercase mb-2 shadow-sm shadow-teal-50" style={{ backgroundColor: BRAND.teal, color: 'white' }}>{job.status}</span>
                        <div className="flex items-center gap-1 text-slate-400">
                          <span className="text-[9px] font-bold uppercase tracking-tighter">{job.views} interesados</span>
                          <ChevronRight size={14} />
                        </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-white border-t border-slate-100 px-10 py-4 flex justify-between items-center z-30">
              <button onClick={() => setView('client-main')} className="flex flex-col items-center" style={{ color: BRAND.blue }}><Briefcase size={22} /><span className="text-[8px] mt-1.5 font-black uppercase tracking-widest">Dashboard</span></button>
              <button onClick={() => setView('profile')} className="text-slate-300 flex flex-col items-center hover:text-blue-400 transition-colors"><User size={22} /><span className="text-[8px] mt-1.5 font-black uppercase tracking-widest">Perfil</span></button>
            </div>
          </div>
        );

      case 'client-candidates':
        return (
          <div className="flex flex-col h-full bg-slate-50/50 overflow-hidden">
            <div className="p-4 flex items-center bg-white border-b border-slate-100 text-left">
              <button onClick={() => setView('client-main')} className="mr-3 text-slate-400 p-1 flex items-center transition-colors hover:text-blue-600"><ChevronLeft size={24}/></button>
              <div className="flex flex-col text-left">
                <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1 text-left">Interesados en:</h2>
                <h3 className="text-sm font-black text-slate-800 leading-tight text-left">{selectedClientJob?.title}</h3>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
               {MOCK_CANDIDATES.map((cand) => (<div key={cand.id} onClick={() => { setSelectedCandidate(cand); setView('candidate-detail'); }} className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 flex items-center animate-in fade-in duration-300 active:scale-98 transition-all group cursor-pointer text-left"><div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center font-black text-blue-600 border border-slate-100 group-hover:bg-blue-50 transition-colors mr-4 shadow-inner">{cand.photo}</div><div className="flex-1 text-left"><h4 className="font-black text-slate-800 text-base">{cand.name}</h4><div className="flex items-center gap-2 mt-1"><Star size={12} fill="#FFD700" stroke="#FFD700"/><span className="text-[10px] font-black text-slate-600">{cand.rating}</span><span className="text-slate-200">|</span><span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{cand.jobs} GIGS</span></div></div><div className="text-right"><p className="text-[8px] font-black text-slate-400 uppercase leading-none mb-1">Match</p><p className="text-base font-black text-teal-500">{cand.match}</p></div></div>))}
            </div>
          </div>
        );

      case 'candidate-detail':
        return (
          <div className="flex flex-col h-full bg-white overflow-hidden animate-in slide-in-from-right duration-300">
            <div className="p-4 flex items-center bg-white border-b border-slate-100 sticky top-0 z-10">
              <button onClick={() => setView('client-candidates')} className="mr-3 text-slate-400 p-1 flex items-center hover:text-blue-600 transition-colors"><ChevronLeft size={28}/></button>
              <div className="flex items-center gap-2"><Logo className="w-8 h-8" showText={false} /><h2 className="text-xs font-black text-slate-800 uppercase tracking-widest leading-none">Perfil Profesional</h2></div>
            </div>
            <div className="flex-1 overflow-y-auto">
              <div className="p-8 text-center bg-slate-50/50">
                <div className="w-24 h-24 bg-white rounded-[2.5rem] mx-auto mb-4 flex items-center justify-center text-3xl font-black text-blue-600 shadow-xl shadow-blue-50 border border-slate-100 transition-transform hover:scale-105 duration-500">{selectedCandidate?.photo}</div>
                <h3 className="text-2xl font-black text-slate-900 leading-tight">{selectedCandidate?.name}</h3>
                <div className="flex items-center justify-center gap-3 mt-4"><div className="flex items-center gap-1.5 bg-yellow-400 text-white px-3 py-1.5 rounded-2xl shadow-md"><Star size={14} fill="white" stroke="white"/><span className="text-xs font-black">{selectedCandidate?.rating}</span></div><div className="flex items-center gap-1.5 bg-white text-slate-600 px-3 py-1.5 rounded-2xl border border-slate-100 shadow-sm"><CheckCircle size={16} className="text-blue-500"/><span className="text-xs font-black">{selectedCandidate?.jobs} Trabajos</span></div></div>
              </div>
              <div className="p-8 space-y-10 text-left">
                <div><h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Sobre el profesional</h4><p className="text-sm text-slate-600 leading-relaxed font-medium italic">"{selectedCandidate?.bio}"</p></div>
                <div><h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Contacto</h4><div className="grid grid-cols-2 gap-4"><button className="flex flex-col items-center justify-center p-6 bg-slate-900 text-white rounded-[2rem] active:scale-95 transition-all shadow-xl shadow-slate-200"><MessageSquare size={24} className="mb-2"/><span className="text-[9px] font-black uppercase tracking-widest">Chat</span></button><button className="flex flex-col items-center justify-center p-6 border-2 border-slate-100 text-slate-800 rounded-[2rem] active:scale-95 transition-all bg-white"><Phone size={24} className="mb-2 text-blue-500"/><span className="text-[10px] font-black uppercase tracking-widest">Llamar</span></button></div></div>
                <div className="bg-blue-600 p-8 rounded-[3rem] shadow-2xl shadow-blue-100 relative overflow-hidden group text-center"><div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 duration-700"></div><h4 className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] mb-6">Calificar servicio</h4><div className="flex justify-center gap-3 mb-8">{[1, 2, 3, 4, 5].map((s) => (<button key={s} onClick={() => setEvaluationRating(s)} className="transition-all active:scale-150"><Star size={36} fill={evaluationRating >= s ? "#FFFFFF" : "none"} stroke="#FFFFFF" strokeWidth={1.5} className={evaluationRating >= s ? 'opacity-100' : 'opacity-40'} /></button>))}</div><button onClick={() => { setView('client-main'); setEvaluationRating(0); }} className="w-full bg-white text-blue-600 font-black py-5 rounded-[1.5rem] shadow-lg flex items-center justify-center gap-2 text-xs uppercase tracking-[0.15em] active:scale-95 transition-all hover:bg-slate-50" style={{ background: 'white' }}>Enviar Evaluación <Send size={16}/></button></div>
              </div>
            </div>
          </div>
        );

      case 'client-post-job':
        return (
          <div className="p-6 md:p-8 h-full flex flex-col bg-white overflow-hidden text-center">
             <div className="flex items-center mb-6"><button onClick={() => { if(regStep > 1) setRegStep(regStep-1); else setView('client-main'); }} className="text-slate-400 mr-4 flex items-center hover:text-blue-600 transition-colors"><ChevronLeft size={24} /></button><div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full transition-all duration-300" style={{ width: `${(regStep/4)*100}%`, background: BRAND.gradient }}></div></div></div>
            <div className="flex-1 overflow-y-auto">
              {regStep === 1 && (<div className="animate-in fade-in slide-in-from-right duration-300 h-full flex flex-col text-center"><h2 className="text-2xl font-black mb-8 tracking-tight leading-none text-slate-800">¿Qué necesitas?</h2><div className="grid grid-cols-2 gap-3 pb-6">{CATEGORIES.map(cat => { const Icon = cat.icon; return (<button key={cat.id} onClick={() => { setNewJob({...newJob, category: cat.name}); setRegStep(2); }} className="p-5 rounded-[2rem] border-2 border-slate-50 bg-slate-50 flex flex-col items-center active:scale-95 transition-all group hover:bg-white hover:border-blue-100"><Icon size={32} strokeWidth={1.5} className="mb-2 text-slate-400 group-hover:text-blue-500 transition-colors" /><span className="text-[10px] font-black uppercase tracking-tighter text-slate-500 group-hover:text-slate-800">{cat.name}</span></button>);})}</div></div>)}
              {regStep === 2 && (<div className="animate-in fade-in slide-in-from-right duration-300 flex flex-col space-y-6 text-left"><h2 className="text-2xl font-black text-slate-800 text-center">Detalles</h2><input type="text" placeholder="Título de la oferta" className="w-full p-5 bg-slate-50 rounded-[1.5rem] border-none outline-none font-bold" value={newJob.title} onChange={(e) => setNewJob({...newJob, title: e.target.value})} /><textarea placeholder="Descripción del trabajo..." className="w-full p-5 bg-slate-50 rounded-[1.5rem] border-none outline-none text-sm h-40 resize-none" value={newJob.description} onChange={(e) => setNewJob({...newJob, description: e.target.value})} /></div>)}
              {regStep === 3 && (<div className="animate-in fade-in slide-in-from-right duration-300 flex flex-col space-y-8 text-center"><h2 className="text-2xl font-black text-slate-800">Presupuesto</h2><div className="flex items-center bg-slate-50 rounded-[1.5rem] px-5 border border-transparent focus-within:border-blue-200 transition-colors"><DollarSign size={20} className="text-slate-400" /><input type="text" placeholder="Monto" className="w-full p-5 bg-transparent border-none outline-none font-black text-xl" value={newJob.budget} onChange={(e) => setNewJob({...newJob, budget: e.target.value})} /></div><div className="flex gap-3"><button onClick={() => setNewJob({...newJob, modality: 'Presencial'})} className={`flex-1 py-5 rounded-[1.5rem] font-black uppercase text-[11px] transition-all ${newJob.modality === 'Presencial' ? 'bg-slate-900 text-white shadow-xl' : 'bg-slate-50 text-slate-400'}`}>Presencial</button><button onClick={() => setNewJob({...newJob, modality: 'Remoto'})} className={`flex-1 py-5 rounded-[1.5rem] font-black uppercase text-[11px] transition-all ${newJob.modality === 'Remoto' ? 'bg-slate-900 text-white shadow-xl' : 'bg-slate-50 text-slate-400'}`}>Remoto</button></div></div>)}
              {regStep === 4 && (<div className="animate-in fade-in slide-in-from-right duration-300 flex flex-col space-y-8 h-full py-4 text-center"><h2 className="text-2xl font-black text-slate-800 tracking-tight text-center">Revisión Final</h2><div className="bg-slate-50 p-8 rounded-[3rem] border border-slate-100 shadow-inner relative overflow-hidden text-center"><div className="absolute top-0 right-0 w-24 h-24 bg-blue-100/30 rounded-full blur-2xl -mr-10 -mt-10"></div><span className="text-[10px] font-black uppercase tracking-[0.2em] block mb-2" style={{ color: BRAND.teal }}>{newJob.category}</span><h3 className="text-xl font-black text-slate-800 mb-4 text-center">{newJob.title || 'Sin título'}</h3><p className="text-xs text-slate-500 mb-8 italic px-4 font-medium leading-relaxed text-center">"{newJob.description || 'Sin descripción'}"</p><div className="pt-6 border-t border-slate-200/50 flex justify-between items-end text-left"><div className="text-left"><p className="text-[9px] font-black text-slate-400 uppercase leading-none mb-1 text-left">Presupuesto</p><p className="text-2xl font-black" style={{ color: BRAND.blue }}>${newJob.budget || '0'}</p></div><div className="text-right"><p className="text-[10px] font-black text-slate-600 uppercase tracking-widest leading-none text-right">{newJob.modality}</p></div></div></div></div>)}
            </div>
            <button onClick={() => { if(regStep < 4) setRegStep(regStep + 1); else publishJob(); }} className="w-full text-white font-black py-5 rounded-[1.5rem] mt-6 shadow-xl active:scale-95 transition-all shadow-blue-100" style={{ background: BRAND.gradient }}>{regStep === 4 ? 'Publicar Ahora' : 'Continuar'}</button>
          </div>
        );

      default: return <div className="p-10 text-center font-black text-sm">Error de carga</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans selection:bg-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-[390px] h-[800px] bg-white shadow-[0_30px_100px_rgba(0,0,0,0.15)] rounded-[3.5rem] border border-slate-200 relative overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-700">
        <div className="absolute top-0 inset-x-0 h-10 z-[100] flex justify-center items-center pointer-events-none"><div className="w-32 h-6 bg-slate-50 rounded-b-3xl"></div></div>
        <div className="flex-1 overflow-hidden relative pt-6">{renderView()}</div>
        <div className="absolute bottom-2 inset-x-0 flex justify-center pointer-events-none z-[100]"><div className="w-24 h-1 bg-slate-100 rounded-full"></div></div>
      </div>
    </div>
  );
}
