import { motion } from 'motion/react';
import { 
  Github, 
  Mail, 
  Terminal, 
  Database, 
  BrainCircuit, 
  ArrowRight,
  Code2,
  Cpu,
  Calendar,
  Layers
} from 'lucide-react';

const SkillBadge = ({ name }: { name: string }) => (
  <div className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-600">
    {name}
  </div>
);

const ProjectCard = ({ title, description, tags }: { title: string, description: string, tags: string[] }) => (
  <motion.div 
    whileHover={{ y: -2 }}
    className="p-6 border border-slate-100 rounded-2xl bg-[#FAFBFC] hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
  >
    <div className="flex justify-between items-start mb-4">
      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{title}</h3>
      <ArrowRight size={18} className="text-slate-300 group-hover:text-blue-500 transform group-hover:translate-x-1 transition-all" />
    </div>
    <p className="text-sm text-slate-500 leading-relaxed mb-6">
      {description}
    </p>
    <div className="flex flex-wrap gap-2">
      {tags.map(tag => (
        <span key={tag} className="px-3 py-1 bg-slate-200/50 text-slate-600 text-[10px] font-bold tracking-wider uppercase rounded-full">
          {tag}
        </span>
      ))}
    </div>
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 md:p-8 lg:p-12">
      {/* Main Container */}
      <main className="w-full max-w-6xl aspect-[4/3] md:min-h-[768px] bg-white rounded-3xl shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col md:flex-row border border-white/50">
        
        {/* Sidebar */}
        <aside className="w-full md:w-[380px] bg-slate-100 border-r border-slate-200 p-8 md:p-12 flex flex-col justify-between overflow-y-auto">
          <div>
            <span className="name-tag mb-6">Developer</span>
            <h1 className="text-5xl font-extrabold text-slate-900 tracking-tightest mb-2 leading-none">
              Aditya<br />Patel
            </h1>
            <h2 className="text-slate-500 text-lg font-medium mb-12">Python Developer Student</h2>
            
            <div className="space-y-8">
              <section>
                <div className="label-caps">Born</div>
                <div className="flex items-center gap-2 text-slate-700 font-medium tracking-tight">
                  <Calendar size={16} className="text-slate-400" />
                  September 5, 2012
                </div>
              </section>

              <section>
                <div className="label-caps">Education</div>
                <div className="flex items-center gap-2 text-slate-700 font-medium tracking-tight">
                  <Layers size={16} className="text-slate-400" />
                  Self-Taught Student Developer
                </div>
              </section>

              <section>
                <div className="label-caps">Contact</div>
                <div className="flex items-center gap-2 text-slate-700 font-medium tracking-tight overflow-hidden text-ellipsis">
                  <Mail size={16} className="text-slate-400 shrink-0" />
                  adityapatel5912@gmail.com
                </div>
              </section>

              <section>
                <div className="label-caps">Core Expertise</div>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center gap-2">
                    <Terminal size={14} className="text-blue-500" />
                    <span className="text-xs font-bold text-slate-600 tracking-tighter">Python</span>
                  </div>
                  <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center gap-2">
                    <Database size={14} className="text-blue-500" />
                    <span className="text-xs font-bold text-slate-600 tracking-tighter">SQL</span>
                  </div>
                  <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center gap-2">
                    <BrainCircuit size={14} className="text-blue-500" />
                    <span className="text-xs font-bold text-slate-600 tracking-tighter">AI Core</span>
                  </div>
                  <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center gap-2">
                    <Cpu size={14} className="text-blue-500" />
                    <span className="text-xs font-bold text-slate-600 tracking-tighter">ML</span>
                  </div>
                </div>
              </section>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200">
            <a 
              href="https://github.com/adityapatel5912" 
              target="_blank"
              className="flex items-center gap-2 text-blue-600 font-bold text-sm group"
            >
              <Github size={18} />
              <span>github.com/adityapatel5912</span>
              <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </aside>

        {/* content */}
        <section className="flex-1 p-8 md:p-14 overflow-y-auto custom-scrollbar">
          <div className="label-caps mb-10 opacity-70">Featured Portolio Work</div>
          
          <div className="space-y-6">
            <ProjectCard 
              title="AI Intelligence Module"
              description="A sophisticated decision-making algorithm built with Python to automate pattern recognition in structured datasets."
              tags={["Python", "AI", "NLP"]}
            />
            <ProjectCard 
              title="SQL Database Architect"
              description="Developed a relational schema for educational resource tracking, optimizing query performance for large datasets."
              tags={["SQL", "Python", "Backend"]}
            />
            <ProjectCard 
              title="Predictive Analysis Tool"
              description="Created an AI-driven tool that analyzes historical data trends to forecast future performance metrics."
              tags={["AI", "Math", "Numpy"]}
            />
          </div>

          <div className="mt-16 pt-8 border-t border-slate-100 flex items-center justify-between">
            <div className="flex gap-4">
              <a href="mailto:adityapatel5912@gmail.com" className="text-slate-400 hover:text-blue-600 transition-colors">
                <Mail size={20} />
              </a>
              <a href="https://github.com/adityapatel5912" className="text-slate-400 hover:text-blue-600 transition-colors">
                <Github size={20} />
              </a>
            </div>
            <div className="text-[11px] font-bold text-slate-300 tracking-widest uppercase">
              Portfolio v1.0 &copy; 2026
            </div>
          </div>
        </section>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
        }
        .tracking-tightest { letter-spacing: -0.04em; }
      `}</style>
    </div>
  );
}
