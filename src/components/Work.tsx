
import { useEffect, useState } from 'react';
import {
  ExternalLink,
  Github,
  FolderGit2,
  X,
  Calendar,
  User,
  Tag,
  Code2,
} from 'lucide-react';

import { projectsData } from '../data/portfolioData';
import type { Project } from '../types';

type ImageStatus = 'primary' | 'fallback' | 'hidden';

export default function Work() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [imageStatus, setImageStatus] = useState<Record<string, ImageStatus>>({});

  // Fallback images
  const fallbackImages: Record<string, string> = {
    p1: 'https://images.unsplash.com/photo-1563013544-824ae1d704d3?auto=format&fit=crop&w=800&q=80',
    p2: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
    p3: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    p4: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    p5: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&w=800&q=80',
    p6: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?auto=format&fit=crop&w=800&q=80',
  };

  // Handle image loading errors
  const handleImageError = (projectId: string) => {
    setImageStatus((previous) => {
      const currentStatus = previous[projectId] || 'primary';

      if (currentStatus === 'primary' && fallbackImages[projectId]) {
        return {
          ...previous,
          [projectId]: 'fallback',
        };
      }

      return {
        ...previous,
        [projectId]: 'hidden',
      };
    });
  };

  // Get image source
  const getImageSource = (project: Project) => {
    const status = imageStatus[project.id] || 'primary';

    if (status === 'fallback') {
      return fallbackImages[project.id];
    }

    return project.imageUrl;
  };

  // Close modal with Escape and prevent background scrolling
  useEffect(() => {
    if (!activeProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject]);

  const closeModal = () => {
    setActiveProject(null);
  };

  return (
    <section
      id="work"
      className="relative mx-auto max-w-6xl px-6 py-20 bg-gradient-to-b from-transparent to-slate-50/20 dark:to-white/[0.01]"
    >
      {/* Section Heading */}
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-100 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 text-xs font-bold uppercase tracking-widest mb-4">
          <FolderGit2 size={14} />
          My Portfolio
        </div>

        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Featured Work
        </h2>

        <p className="mt-4 max-w-xl mx-auto text-sm md:text-base leading-relaxed text-gray-500 dark:text-gray-400">
          A selection of projects where I turn ideas into practical digital
          experiences using modern technologies.
        </p>

        <div className="w-16 h-1 bg-gradient-to-r from-violet-600 to-fuchsia-500 rounded-full mx-auto mt-6" />
      </div>

      {/* Projects Grid */}
      {projectsData.length > 0 ? (
        <div
          id="projects-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {projectsData.map((project: Project) => {
            const status = imageStatus[project.id] || 'primary';

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveProject(project)}
                aria-label={`View details for ${project.title}`}
                className="group text-left bg-white dark:bg-[#10101b] rounded-3xl border border-gray-200 dark:border-white/5 hover:border-violet-500/40 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-violet-500/5 transition-all duration-300 hover:-translate-y-2 flex flex-col h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                {/* Project Image */}
                <div className="relative aspect-video w-full overflow-hidden bg-gray-100 dark:bg-white/5">
                  {status !== 'hidden' ? (
                    <img
                      src={getImageSource(project)}
                      alt={project.title}
                      onError={() => handleImageError(project.id)}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-violet-950 to-indigo-950">
                      <Code2 size={48} className="text-violet-300 opacity-70" />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-300" />

                  <span className="absolute top-4 right-4 bg-white/90 dark:bg-gray-950/80 backdrop-blur-sm text-[11px] font-bold text-gray-800 dark:text-gray-200 px-3 py-1.5 rounded-full border border-white/20 shadow-sm flex items-center gap-1.5">
                    <FolderGit2 size={12} className="text-violet-500" />
                    View Details
                  </span>
                </div>

                {/* Project Content */}
                <div className="p-6 md:p-7 flex flex-col flex-1 w-full">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] font-bold bg-violet-50 dark:bg-violet-500/10 border border-violet-100 dark:border-violet-500/10 px-2.5 py-1 rounded-md text-violet-700 dark:text-violet-300 uppercase tracking-widest"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors line-clamp-1 mb-2">
                    {project.title}
                  </h3>

                  <p className="text-gray-500 dark:text-gray-400 text-sm line-clamp-2 leading-relaxed mb-5">
                    {project.description}
                  </p>

                  <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/5 flex justify-between items-center text-xs font-bold">
                    <span className="text-gray-400 dark:text-gray-500">
                      {project.role || 'Developer'}
                    </span>

                    <span className="flex items-center gap-1.5 text-violet-600 dark:text-violet-400 group-hover:gap-2.5 transition-all">
                      Explore Project
                      <ExternalLink size={13} />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 text-gray-500 dark:text-gray-400">
          No projects available yet.
        </div>
      )}

      {/* Project Details Modal */}
      {activeProject && (
        <div
          id="project-modal-backdrop"
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 animate-[fadeIn_0.25s_ease]"
        >
          <div
            id="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0f0f18] border border-gray-200 dark:border-white/10 rounded-[28px] md:rounded-[32px] shadow-2xl animate-[scaleIn_0.3s_cubic-bezier(0.175,0.885,0.32,1.1)]"
          >
            {/* Modal Image */}
            <div className="relative aspect-video w-full bg-gray-100 dark:bg-white/5">
              {(imageStatus[activeProject.id] || 'primary') !== 'hidden' ? (
                <img
                  src={getImageSource(activeProject)}
                  alt={activeProject.title}
                  onError={() => handleImageError(activeProject.id)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-violet-950 to-indigo-950">
                  <Code2 size={56} className="text-violet-300 opacity-70" />
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              {/* Close Button */}
              <button
                type="button"
                onClick={closeModal}
                id="modal-close-btn"
                aria-label="Close project details"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 dark:bg-[#1a1a2e]/90 text-gray-900 dark:text-white hover:text-rose-500 shadow-md flex items-center justify-center transition-all hover:rotate-90 cursor-pointer"
              >
                <X size={19} />
              </button>

              {/* Project Title */}
              <div className="absolute bottom-5 left-6 right-6">
                <span className="text-xs font-bold uppercase tracking-widest text-violet-300">
                  Project Details
                </span>

                <h3
                  id="project-modal-title"
                  className="text-xl sm:text-2xl font-black text-white tracking-wide mt-1"
                >
                  {activeProject.title}
                </h3>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                {activeProject.description}
              </p>

              {/* Project Information */}
              <div className="grid grid-cols-2 gap-4 py-5 border-y border-gray-100 dark:border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-500/10 flex items-center justify-center">
                    <User size={16} className="text-violet-600 dark:text-violet-400" />
                  </div>

                  <div>
                    <span className="block text-[10px] text-gray-400 uppercase tracking-widest">
                      My Role
                    </span>
                    <strong className="text-sm text-gray-800 dark:text-gray-200 font-semibold">
                      {activeProject.role || 'Developer'}
                    </strong>
                  </div>
                </div>

                {activeProject.date && (
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-500/10 flex items-center justify-center">
                      <Calendar size={16} className="text-violet-600 dark:text-violet-400" />
                    </div>

                    <div>
                      <span className="block text-[10px] text-gray-400 uppercase tracking-widest">
                        Timeline
                      </span>
                      <strong className="text-sm text-gray-800 dark:text-gray-200 font-semibold">
                        {activeProject.date}
                      </strong>
                    </div>
                  </div>
                )}
              </div>

              {/* Technologies */}
              <div>
                <span className="block text-[10px] text-gray-500 dark:text-gray-400 uppercase tracking-widest font-bold mb-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Tag size={13} className="text-violet-500" />
                    Technologies Used
                  </span>
                </span>

                <div className="flex flex-wrap gap-2">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/5 text-xs font-semibold text-gray-600 dark:text-gray-300 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Links */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100 dark:border-white/5">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 text-gray-800 dark:text-gray-200 font-bold transition-all text-xs"
                  >
                    <Github size={17} />
                    View Source Code
                  </a>
                )}

                {activeProject.projectUrl &&
                activeProject.projectUrl !== '#' ? (
                  <a
                    href={activeProject.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:from-violet-700 hover:to-fuchsia-600 text-white font-bold transition-all text-xs shadow-lg shadow-violet-500/20"
                  >
                    <ExternalLink size={17} />
                    Live Preview
                  </a>
                ) : (
                  <span className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-gray-100 dark:bg-white/5 text-gray-400 dark:text-gray-500 font-bold text-xs cursor-not-allowed">
                    <ExternalLink size={17} />
                    Preview Unavailable
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
