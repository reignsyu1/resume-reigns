import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail, Phone, ChevronRight, GraduationCap, Briefcase, User, ExternalLink, PenTool, Image as ImageIcon, BookOpen, Video, Star } from 'lucide-react';
import { PROJECTS, EXPERIENCE, EDUCATION, SELF_EVALUATION, SOCIAL_LINKS, MY_NAME, BIO_SUMMARY } from './constants';
import { Project } from './types';

// --- Navbar Component ---
const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const links = [
    { name: '作品集', path: '/' },
    { name: '工作经历', path: '/experience' },
    { name: '学习经历', path: '/education' },
    { name: '联系我', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold text-primary">{MY_NAME}</Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 ${
                  location.pathname === link.path 
                    ? 'text-primary' 
                    : 'text-slate-600 hover:text-primary'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-primary p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  location.pathname === link.path
                    ? 'bg-indigo-50 text-primary'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

// --- Page Animation ---
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

// --- Project Modal Component ---
const ProjectModal: React.FC<{ project: Project | null; onClose: () => void }> = ({ project, onClose }) => {
  if (!project) return null;

  const getBadgeStyle = (category: string) => {
    switch(category) {
      case 'copywriting': return 'bg-indigo-100 text-indigo-700';
      case 'graphic': return 'bg-emerald-100 text-emerald-700';
      case 'video': return 'bg-rose-100 text-rose-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch(category) {
      case 'copywriting': return '文案';
      case 'graphic': return '图文';
      case 'video': return '视频';
      default: return category;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-3xl max-h-[85vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
      >
        <div className="relative h-48 sm:h-64 flex-shrink-0">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
            <div className="p-6 text-white">
               <h2 className="text-2xl sm:text-3xl font-bold">{project.title}</h2>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors backdrop-blur-sm"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6 sm:p-8 overflow-y-auto custom-scrollbar">
          <div className="flex flex-wrap gap-2 mb-6">
             <span className={`px-3 py-1 rounded-full text-xs font-bold ${getBadgeStyle(project.category)}`}>
                {getCategoryLabel(project.category)}
             </span>
             {project.tags.map(tag => (
                <span key={tag} className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded-full font-medium">
                  #{tag}
                </span>
             ))}
          </div>

          {project.content ? (
             <div className="prose prose-slate max-w-none prose-headings:font-bold prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-4 prose-p:leading-relaxed whitespace-pre-line text-slate-700">
                {project.content}
             </div>
          ) : (
            <p className="text-slate-600 leading-relaxed">{project.description}</p>
          )}

          {project.link && project.link !== '#' && (
            <div className="mt-8 pt-6 border-t border-slate-100">
               <a 
                 href={project.link} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition font-medium"
               >
                 访问项目链接 <ExternalLink size={18} />
               </a>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

// --- Page Components ---

const PortfolioPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'copywriting' | 'graphic' | 'video'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = PROJECTS.filter(p => filter === 'all' || p.category === filter);

  const getBadgeStyle = (category: string) => {
    switch(category) {
      case 'copywriting': return 'bg-indigo-100 text-indigo-700';
      case 'graphic': return 'bg-emerald-100 text-emerald-700';
      case 'video': return 'bg-rose-100 text-rose-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch(category) {
      case 'copywriting': return '文案';
      case 'graphic': return '图文';
      case 'video': return '视频';
      default: return category;
    }
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">个人作品集</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">{BIO_SUMMARY}</p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center mb-10 gap-2 sm:gap-4">
        <button 
          onClick={() => setFilter('all')}
          className={`px-6 py-2 rounded-full font-medium transition-all ${
            filter === 'all' ? 'bg-primary text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          全部
        </button>
        <button 
          onClick={() => setFilter('copywriting')}
          className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition-all ${
            filter === 'copywriting' ? 'bg-primary text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          <PenTool size={16} /> 文案
        </button>
        <button 
          onClick={() => setFilter('graphic')}
          className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition-all ${
            filter === 'graphic' ? 'bg-primary text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          <ImageIcon size={16} /> 图文
        </button>
         <button 
          onClick={() => setFilter('video')}
          className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition-all ${
            filter === 'video' ? 'bg-primary text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Video size={16} /> 视频
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <div 
            key={project.id} 
            className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 overflow-hidden cursor-pointer"
            onClick={() => setSelectedProject(project)}
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              <div className={`absolute top-4 right-4 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold shadow-sm ${getBadgeStyle(project.category).replace('bg-', 'bg-white/90 ')}`}>
                {getCategoryLabel(project.category)}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
              <p className="text-slate-600 text-sm mb-4 line-clamp-3">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map(tag => (
                  <span key={tag} className="bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full font-medium">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="inline-flex items-center text-primary font-medium hover:underline text-sm">
                {project.content ? (
                    <>
                        <BookOpen size={14} className="ml-0 mr-1" /> 阅读完整内容
                    </>
                ) : (
                    <>
                        查看详情 <ExternalLink size={14} className="ml-1" />
                    </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredProjects.length === 0 && (
        <div className="text-center text-slate-400 py-12">
          暂无该分类下的作品内容，等待上传中...
        </div>
      )}

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const ExperiencePage: React.FC = () => {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <h1 className="text-3xl font-bold text-slate-900 mb-12 flex items-center gap-3">
        <Briefcase className="text-primary" /> 工作经历
      </h1>
      
      <div className="space-y-12">
        {EXPERIENCE.map((job) => (
          <div key={job.id} className="relative pl-8 sm:pl-0">
            {/* Timeline Line */}
            <div className="hidden sm:block absolute left-[180px] top-0 bottom-0 w-px bg-slate-200 -z-10 last:bottom-auto last:h-full"></div>
            
            <div className="flex flex-col sm:flex-row items-start group">
              <div className="sm:w-[180px] flex-shrink-0 mb-2 sm:mb-0 sm:pr-8 text-sm font-semibold text-slate-400 pt-1">
                {job.period}
              </div>
              
              {/* Timeline Dot */}
              <div className={`hidden sm:block absolute left-[176px] mt-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-white ${job.highlight ? 'bg-indigo-600 scale-125' : 'bg-slate-400'}`}></div>
              
              <div className={`flex-1 p-6 rounded-xl transition-all duration-300 ${
                job.highlight 
                  ? 'bg-white border-2 border-primary shadow-lg relative' 
                  : 'bg-white border border-slate-100 shadow-sm hover:shadow-md'
              }`}>
                {job.highlight && (
                   <span className="absolute -top-3 right-4 bg-primary text-white text-xs px-2 py-1 rounded shadow-sm flex items-center gap-1">
                     <Star size={10} fill="currentColor" /> 核心经历
                   </span>
                )}
                <h3 className="text-xl font-bold text-slate-900">{job.role}</h3>
                <h4 className="text-lg text-primary font-medium mb-4">{job.company}</h4>
                <p className="text-slate-600 leading-relaxed">{job.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const EducationPage: React.FC = () => {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <h1 className="text-3xl font-bold text-slate-900 mb-12 flex items-center gap-3">
        <GraduationCap className="text-primary" /> 学习经历
      </h1>

      <div className="grid gap-6">
        {EDUCATION.map((edu) => (
          <div key={edu.id} className="flex bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:border-indigo-100 transition-all">
            <div className="mr-6 hidden sm:flex items-center justify-center w-16 h-16 bg-indigo-50 rounded-full text-primary flex-shrink-0">
              <GraduationCap size={32} />
            </div>
            <div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2">
                <h3 className="text-xl font-bold text-slate-900">{edu.school}</h3>
                <span className="text-sm font-semibold text-slate-400 bg-slate-50 px-3 py-1 rounded-full">{edu.period}</span>
              </div>
              <h4 className="text-lg text-primary font-medium mb-3">{edu.degree}</h4>
              <p className="text-slate-600">{edu.description}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const ContactPage: React.FC = () => {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Self Evaluation */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <User className="text-primary" /> 自我评价
          </h1>
          <div className="prose prose-slate text-slate-600 leading-relaxed whitespace-pre-line bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            {SELF_EVALUATION}
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-bold text-slate-900 mb-4">联系方式</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SOCIAL_LINKS.map((link) => (
                <a 
                  key={link.platform} 
                  href={link.url}
                  className="flex items-center gap-3 bg-white p-4 border border-slate-200 rounded-xl text-slate-600 hover:text-white hover:bg-primary hover:border-primary transition-all shadow-sm"
                  title={link.platform}
                >
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-50 text-primary">
                    {link.iconName === 'Phone' && <Phone size={20} />}
                    {link.iconName === 'Mail' && <Mail size={20} />}
                    {link.iconName === 'Github' && <Github size={20} />}
                    {link.iconName === 'Linkedin' && <Linkedin size={20} />}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-400 font-semibold uppercase">{link.platform}</span>
                    <span className="text-sm font-medium">{link.text || link.url}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-lg">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">发送消息</h2>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">姓名</label>
              <input type="text" className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" placeholder="您的姓名" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">电子邮箱</label>
              <input type="email" className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" placeholder="您的邮箱地址" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">留言内容</label>
              <textarea rows={4} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" placeholder="请在此输入您的留言..."></textarea>
            </div>
            <button className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
              发送消息
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main App Component ---
const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<PortfolioPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/education" element={<EducationPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        
        <footer className="bg-white border-t border-slate-200 py-8 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} {MY_NAME}. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
};

export default App;