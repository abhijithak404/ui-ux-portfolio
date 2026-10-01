import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PROJECTS } from '../constants';
import { ArrowLeft, Calendar, Code, ExternalLink, ArrowRight, Figma } from 'lucide-react';
import { motion } from 'framer-motion';

export const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = PROJECTS.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/#work');
    }
  };

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-dark-950 text-slate-900 dark:text-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
          <Link to="/" className="text-primary-500 hover:underline">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-dark-950 min-h-screen pt-24 pb-20">
      <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Navigation */}
        <button
          onClick={handleBack}
          className="inline-flex items-center text-slate-500 hover:text-primary-500 transition-colors mb-8 group cursor-pointer font-medium"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-bold rounded-full uppercase tracking-wider">
              {project.category}
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-display font-bold text-slate-900 dark:text-white mb-6 leading-tight">
            {project.title}
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 leading-relaxed mb-10">
            {project.description}
          </p>

          {/* Meta Data Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-y border-slate-200 dark:border-slate-800 mb-12">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                <Code className="w-4 h-4" /> Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map(tech => (
                  <span key={tech} className="text-slate-600 dark:text-slate-400 text-sm">{tech}</span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4" /> Timeline
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">2 weeks</p>
            </div>
            <div>
              {project.figma && (
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                    <Figma className="w-4 h-4" /> Design File
                  </h3>
                  <a href={project.figma} target="_blank" rel="noopener noreferrer" className="text-primary-600 dark:text-primary-400 text-sm hover:underline font-medium">View Figma File</a>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Top Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="w-full rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl mb-16 border border-slate-200/80 dark:border-slate-800 bg-slate-100 dark:bg-slate-900"
        >
          <img
            src={project.images?.[0] || project.thumbnail}
            alt={`${project.title} - Hero Preview`}
            className="w-full h-auto object-cover object-center block"
          />
        </motion.div>

        {/* Challenge & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">The Challenge</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {project.challenge}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">The Solution</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {project.solution}
            </p>
          </motion.div>
        </div>

        {/* Two Landscape Image Sections in Bottom (Down by Down & Responsive) */}
        {((project.bottomImages && project.bottomImages.length > 0) || (project.images && project.images.length > 1)) && (
          <div className="flex flex-col space-y-12 md:space-y-16 mb-16">
            {(project.bottomImages || project.images.slice(1)).map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="w-full rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-100 dark:bg-slate-900"
              >
                <img
                  src={img}
                  alt={`${project.title} - Showcase ${idx + 1}`}
                  className="w-full h-auto object-cover object-center block"
                />
              </motion.div>
            ))}
          </div>
        )}

        {/* Next Project Nav (Behance Focus) */}
        <div className="text-center pt-12 border-t border-slate-200 dark:border-slate-800 space-y-6">
          <a
            href={project.behance}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold text-lg hover:scale-105 transition-transform group shadow-lg"
          >
            View on Behance <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <div>
            <button
              onClick={handleBack}
              className="text-slate-500 hover:text-slate-900 dark:hover:text-white text-sm font-medium transition-colors cursor-pointer"
            >
              or return to all projects
            </button>
          </div>
        </div>

      </article>
    </div>
  );
};