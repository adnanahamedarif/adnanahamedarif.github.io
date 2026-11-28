
import { useState } from 'react';
import {
  Download,
  FileText,
  GraduationCap,
  Code2,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';

export default function About() {
  const [imgError, setImgError] = useState(false);
  const [downloadStarted, setDownloadStarted] = useState(false);

  const cvDownloadUrl =
    'https://drive.google.com/uc?export=download&id=1CLnnFgIyvjyTtdA49vkUCH1jfK69Vccm';

  const handleDownload = () => {
    setDownloadStarted(true);

    // Reset button feedback
    setTimeout(() => {
      setDownloadStarted(false);
    }, 3000);
  };

  return (
    <section
      id="about"
      className="relative py-24 px-6 overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute top-20 left-[-180px] w-[400px] h-[400px] rounded-full bg-violet-600/[0.07] blur-[130px] pointer-events-none" />

      <div className="absolute bottom-10 right-[-180px] w-[400px] h-[400px] rounded-full bg-fuchsia-600/[0.06] blur-[130px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="mb-16">

          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-violet-500" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-violet-500">
              Get to Know Me
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            About{' '}
            <span className="bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <p className="mt-4 max-w-xl text-sm md:text-base leading-relaxed text-gray-500 dark:text-gray-400">
            A little introduction about who I am, what I do,
            and what drives my passion for technology.
          </p>

        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* LEFT: PROFILE IMAGE */}
          <div className="relative flex justify-center items-center py-8">

            {/* Outer Decorative Ring */}
            <div className="absolute w-[320px] h-[380px] sm:w-[390px] sm:h-[460px] rounded-[40px] border border-dashed border-violet-500/20 rotate-3 animate-[spin_50s_linear_infinite]" />

            {/* Background Glow */}
            <div className="absolute w-[280px] h-[340px] rounded-full bg-violet-600/20 blur-[80px] animate-glowPulse" />

            {/* Image Container */}
            <div className="relative z-10 w-[280px] h-[350px] sm:w-[340px] sm:h-[420px] animate-avatarFloat">

              {/* Gradient Frame */}
              <div className="absolute inset-0 rounded-[30px] p-[3px] bg-gradient-to-br from-violet-500 via-fuchsia-500 to-indigo-500 animate-borderGlow">

                <div className="w-full h-full rounded-[27px] overflow-hidden border-[5px] border-white dark:border-[#090910] bg-gray-100 dark:bg-[#141420]">

                  {imgError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-violet-950 to-indigo-950 text-white p-6 text-center">

                      <FileText size={48} className="text-violet-400 mb-5" />

                      <h3 className="text-xl font-bold">
                        Adnan Ahamed Arif
                      </h3>

                      <p className="text-xs text-gray-400 mt-2">
                        Computer Science & Engineering
                      </p>

                      <span className="mt-5 text-xs text-violet-300">
                        Developer Portfolio
                      </span>

                    </div>
                  ) : (
                    <img
                      src="/assets/about.jpg"
                      alt="Adnan Ahamed Arif"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                    />
                  )}

                </div>
              </div>

              {/* Floating Education Card */}
              <div className="absolute -left-8 sm:-left-14 top-[18%] flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/95 dark:bg-[#151522]/95 backdrop-blur-xl border border-gray-200 dark:border-white/10 shadow-xl animate-floatLeft">

                <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-500">
                  <GraduationCap size={21} />
                </div>

                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                    Education
                  </p>

                  <p className="text-xs font-bold text-gray-800 dark:text-white">
                    CSE Student
                  </p>
                </div>

              </div>

              {/* Floating Developer Card */}
              <div className="absolute -right-6 sm:-right-12 bottom-[15%] flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/95 dark:bg-[#151522]/95 backdrop-blur-xl border border-gray-200 dark:border-white/10 shadow-xl animate-floatRight">

                <div className="w-10 h-10 rounded-xl bg-fuchsia-500/10 flex items-center justify-center text-fuchsia-500">
                  <Code2 size={20} />
                </div>

                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                    Passion
                  </p>

                  <p className="text-xs font-bold text-gray-800 dark:text-white">
                    Development
                  </p>
                </div>

              </div>

            </div>
          </div>

          {/* RIGHT: ABOUT CONTENT */}
          <div>

            {/* Small Label */}
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-5">
              <Sparkles size={14} />
              Professional Profile
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white leading-snug mb-6">
              Building Digital Experiences
              <span className="block bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                Through Technology.
              </span>
            </h3>

            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-[1.9] mb-5">
              Hello! I'm{' '}
              <strong className="text-gray-900 dark:text-white">
                Adnan Ahamed Arif
              </strong>
              , a passionate Computer Science and Engineering
              student who enjoys building modern web applications
              and solving real-world problems through technology.
            </p>

            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-[1.9] mb-7">
              Currently pursuing my undergraduate degree at{' '}
              <strong className="text-violet-600 dark:text-violet-400">
                American International University - Bangladesh (AIUB)
              </strong>
              . I enjoy working with modern frontend and backend
              technologies, designing clean user interfaces, and
              developing efficient software solutions.
            </p>

            {/* Focus Areas */}
            <div className="grid grid-cols-2 gap-3 mb-8">

              <div className="p-4 rounded-2xl bg-white dark:bg-[#11111b] border border-gray-200 dark:border-white/[0.07] hover:border-violet-500/40 transition-colors">

                <Code2 size={20} className="text-violet-500 mb-3" />

                <h4 className="text-sm font-bold text-gray-900 dark:text-white">
                  Web Development
                </h4>

                <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">
                  Modern full-stack applications
                </p>

              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-[#11111b] border border-gray-200 dark:border-white/[0.07] hover:border-fuchsia-500/40 transition-colors">

                <Sparkles size={20} className="text-fuchsia-500 mb-3" />

                <h4 className="text-sm font-bold text-gray-900 dark:text-white">
                  Problem Solving
                </h4>

                <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">
                  Logic and analytical thinking
                </p>

              </div>

            </div>

            {/* CV Download */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">

              <a
                href={cvDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleDownload}
                className="group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:from-violet-700 hover:to-fuchsia-600 text-white text-sm font-bold shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 hover:-translate-y-1 transition-all duration-300"
              >

                {downloadStarted ? (
                  <CheckCircle2 size={18} />
                ) : (
                  <Download size={18} className="group-hover:translate-y-0.5 transition-transform" />
                )}

                {downloadStarted ? 'Opening CV...' : 'Download My CV'}

                <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />

              </a>

              <span className="text-[11px] text-gray-400 dark:text-gray-500">
                <FileText size={13} className="inline mr-1" />
                Curriculum Vitae (PDF)
              </span>

            </div>

          </div>

        </div>

        {/* Bottom Statement */}
        <div className="mt-20 pt-8 border-t border-gray-200 dark:border-white/[0.07] text-center">

          <p className="text-sm text-gray-500 dark:text-gray-400">
            <span className="text-violet-500 font-bold">
              Always learning.
            </span>{' '}
            Always building. Always improving.
          </p>

        </div>

      </div>
    </section>
  );
}
