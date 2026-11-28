
import { useState } from 'react';
import { skillsData } from '../data/portfolioData';
import { Skill } from '../types';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

const categories = [
  'All',
  'Language',
  'Frontend',
  'Backend',
  'Authentication',
  'Database & Tools',
  'Core Skills',
];

  const filteredSkills =
    selectedCategory === 'All'
      ? skillsData
      : skillsData.filter(
          (skill) => skill.category === selectedCategory
        );

  return (
    <section
      id="skills"
      className="relative py-24 px-6 overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute top-20 left-[-150px] w-[350px] h-[350px] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-[-100px] w-[350px] h-[350px] rounded-full bg-fuchsia-600/10 blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="mb-12">

          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-violet-500" />
            <span className="text-violet-500 text-xs font-bold uppercase tracking-[0.25em]">
              My Expertise
            </span>
          </div>
          

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">

            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                Skills &{' '}
                <span className="bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                  Technologies
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm md:text-base leading-relaxed text-gray-500 dark:text-gray-400">
                The tools and technologies I use to transform
                ideas into functional, scalable, and beautiful
                digital experiences.
              </p>
            </div>

            <div className="text-sm text-gray-500 dark:text-gray-400">
              <span className="text-3xl font-bold text-gray-900 dark:text-white">
                {filteredSkills.length}
              </span>
              <span className="ml-2">Technologies</span>
            </div>

          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => {
            const active = selectedCategory === cat;

            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-300 ${
                  active
                    ? 'bg-violet-600 text-white border-violet-600 shadow-lg shadow-violet-600/20'
                    : 'bg-white/70 dark:bg-white/[0.03] text-gray-600 dark:text-gray-400 border-gray-200 dark:border-white/10 hover:border-violet-500/50 hover:text-violet-500'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          id="skills-grid"
        >
          {filteredSkills.map((skill: Skill) => {
            const isHovered = hoveredSkill === skill.name;

            return (
              <div
                key={skill.name}
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
                className={`group relative rounded-2xl p-5 sm:p-6 border overflow-hidden transition-all duration-300 ${
                  isHovered
                    ? 'border-violet-500/50 bg-violet-50 dark:bg-violet-500/[0.07] -translate-y-1 shadow-xl shadow-violet-500/10'
                    : 'border-gray-200 dark:border-white/[0.07] bg-white dark:bg-[#11111b] hover:border-violet-500/30'
                }`}
              >
                {/* Top Accent */}
                <div
                  className="absolute top-0 left-0 h-[2px] transition-all duration-300"
                  style={{
                    width: isHovered ? '100%' : '0%',
                    backgroundColor: skill.color,
                  }}
                />

                {/* Icon */}
                <div className="flex items-center justify-between mb-6">

                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor: `${skill.color}12`,
                      color: skill.color,
                    }}
                  >
                    {skill.svgPath ? (
                      <svg
                        viewBox={skill.svgViewBox || '0 0 24 24'}
                        className="w-8 h-8"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d={skill.svgPath} />
                      </svg>
                    ) : (
                      <span className="text-xl font-bold font-mono">
                        {skill.name.slice(0, 2)}
                      </span>
                    )}
                  </div>

                  <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                    {skill.category}
                  </span>

                </div>

                {/* Skill Name */}
                <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white mb-2">
                  {skill.name}
                </h3>

                {/* Description */}
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed min-h-[36px]">
                  {skill.description}
                </p>

                {/* Proficiency */}
                <div className="mt-5">

                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                      Proficiency
                    </span>

                    <span
                      className="text-xs font-bold"
                      style={{ color: skill.color }}
                    >
                      {skill.level}%
                    </span>
                  </div>

                  <div className="h-1.5 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{
                        width: `${skill.level}%`,
                        backgroundColor: skill.color,
                      }}
                    />
                  </div>

                </div>

              </div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-2 text-center">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />

          <p className="text-xs text-gray-500 dark:text-gray-400">
            Always learning, experimenting, and exploring new technologies.
          </p>
        </div>

      </div>
    </section>
  );
}
