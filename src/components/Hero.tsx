
import { useState } from 'react';
import {
  Github,
  Linkedin,
  Facebook,
  ArrowUpRight,
  ArrowDown,
  Code2,
  Sparkles,
} from 'lucide-react';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  const handleScroll = (id: string) => {
    const element = document.querySelector(id);

    if (element) {
      const top =
        element.getBoundingClientRect().top +
        window.scrollY -
        80;

      window.scrollTo({
        top,
        behavior: 'smooth',
      });
    }
  };

  const socials = [
    {
      name: 'GitHub',
      url: 'https://github.com/AdnanAhamedArif',
      icon: Github,
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/adnan-ahamed-arif/',
      icon: Linkedin,
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/adnan.ahamed.786/',
      icon: Facebook,
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden px-6 pt-28 pb-20"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">

        <div className="absolute top-20 left-[-150px] w-[450px] h-[450px] rounded-full bg-violet-600/[0.08] blur-[130px]" />

        <div className="absolute bottom-0 right-[-150px] w-[450px] h-[450px] rounded-full bg-fuchsia-600/[0.07] blur-[130px]" />

        {/* Grid Background */}
        <div
          className="absolute inset-0 opacity-[0.025] dark:opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(139,92,246,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.7) 1px, transparent 1px)',
            backgroundSize: '55px 55px',
            maskImage:
              'linear-gradient(to bottom, black, transparent 85%)',
          }}
        />

      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-16 lg:gap-10">

          {/* LEFT: INTRODUCTION */}
          <div className="text-center lg:text-left">

            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] text-emerald-600 dark:text-emerald-400 text-[10px] sm:text-xs font-bold uppercase tracking-[0.13em] mb-8">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>

              Open to Software Engineering Roles
            </div>

            {/* Introduction */}
            <div className="mb-7">

              <div className="flex items-center justify-center lg:justify-start gap-2 text-gray-500 dark:text-gray-400 text-sm font-medium mb-4">
                <Sparkles size={16} className="text-violet-500" />
                Hello, I'm
              </div>

              <h1 className="text-5xl sm:text-6xl xl:text-[76px] font-black tracking-[-0.055em] leading-[1.08] text-gray-900 dark:text-white">
                Adnan

                <span className="block mt-2 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-500 dark:from-violet-400 dark:via-fuchsia-400 dark:to-indigo-400 bg-clip-text text-transparent">
                  Ahamed Arif<span className="text-violet-500">.</span>
                </span>
              </h1>

            </div>

            {/* Role */}
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-6">

              <div className="h-[2px] w-8 bg-gradient-to-r from-violet-500 to-fuchsia-500" />

              <h2 className="text-base sm:text-lg font-bold text-gray-700 dark:text-gray-200">
                Full Stack Developer
              </h2>

              <span className="text-gray-400 dark:text-gray-600">/</span>

              <span className="text-sm text-gray-500 dark:text-gray-400">
                CSE Student
              </span>

            </div>

            {/* Description */}
            <p className="max-w-xl mx-auto lg:mx-0 text-sm sm:text-base text-gray-500 dark:text-gray-400 leading-[1.9]">
              I'm a Computer Science and Engineering student at
              <span className="text-gray-800 dark:text-gray-200 font-semibold">
                {' '}AIUB
              </span>
              , passionate about building modern web applications
              and solving real-world problems through technology.
              I enjoy turning ideas into meaningful digital
              experiences.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 mt-9">

              <button
                onClick={() => handleScroll('#contact')}
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:from-violet-700 hover:to-fuchsia-600 text-white text-sm font-bold shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 hover:-translate-y-1 transition-all duration-300"
              >
                Let's Connect

                <ArrowUpRight
                  size={17}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </button>

              <button
                onClick={() => handleScroll('#work')}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] text-gray-700 dark:text-gray-200 text-sm font-bold hover:border-violet-500/50 hover:text-violet-500 transition-all duration-300"
              >
                <Code2 size={17} />
                Explore Projects
              </button>

            </div>

            {/* Social Links */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">

              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">
                Find me on
              </span>

              <div className="flex items-center gap-3">
                {socials.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className="w-11 h-11 flex items-center justify-center rounded-xl border border-gray-200 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.03] text-gray-500 dark:text-gray-400 hover:text-violet-500 hover:border-violet-500/40 hover:bg-violet-500/5 hover:-translate-y-1 transition-all duration-300"
                    >
                      <Icon size={19} />
                    </a>
                  );
                })}
              </div>

            </div>

          </div>


          {/* RIGHT: ANIMATED PROFILE */}
          <div className="relative flex items-center justify-center py-12">

            {/* Outer Rotating Ring */}
            <div className="absolute w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] xl:w-[480px] xl:h-[480px] rounded-full border border-dashed border-violet-500/20 animate-[spin_35s_linear_infinite]" />

            {/* Second Rotating Ring */}
            <div className="absolute w-[310px] h-[310px] sm:w-[380px] sm:h-[380px] xl:w-[440px] xl:h-[440px] rounded-full border border-fuchsia-500/20 animate-[spin_22s_linear_infinite_reverse]" />

            {/* Background Glow */}
            <div className="absolute w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] rounded-full bg-violet-600/20 blur-[65px] animate-glowPulse" />

            {/* Orbiting Dots */}
            <div className="absolute w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] xl:w-[480px] xl:h-[480px] animate-[spin_12s_linear_infinite] pointer-events-none">
              <div className="absolute top-[8%] right-[18%] w-4 h-4 rounded-full bg-fuchsia-500 shadow-[0_0_20px_5px_rgba(217,70,239,0.5)]" />
              <div className="absolute bottom-[8%] left-[18%] w-3 h-3 rounded-full bg-violet-500 shadow-[0_0_20px_5px_rgba(139,92,246,0.5)]" />
            </div>

            {/* Main Profile */}
            <div className="relative z-10 animate-avatarFloat">

              {/* Animated Gradient Frame */}
              <div className="relative p-[3px] rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-indigo-500 animate-borderGlow">

                <div className="w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] xl:w-[350px] xl:h-[350px] rounded-full overflow-hidden border-[6px] border-white dark:border-[#090910] bg-gray-100 dark:bg-[#141420]">

                  {imgError ? (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-violet-950 to-indigo-950">
                      <span className="text-7xl font-black bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                        AA
                      </span>
                    </div>
                  ) : (
                    <img
                      src="/assets/perfil.png"
                      alt="Adnan Ahamed Arif"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-110"
                    />
                  )}

                </div>
              </div>

              {/* Development Card */}
              <div className="absolute -left-10 sm:-left-20 top-[20%] flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/90 dark:bg-[#151522]/95 backdrop-blur-xl border border-gray-200 dark:border-white/10 shadow-xl animate-floatLeft">

                <div className="w-9 h-9 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-500">
                  <Code2 size={19} />
                </div>

                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                    Development
                  </p>
                  <p className="text-xs font-bold text-gray-800 dark:text-white">
                    Full Stack
                  </p>
                </div>
              </div>

             
              {/* Status Card */}
              <div className="absolute -right-5 sm:-right-14 bottom-[17%] flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/90 dark:bg-[#151522]/95 backdrop-blur-xl border border-gray-200 dark:border-white/10 shadow-xl animate-floatRight">

                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_12px_rgba(52,211,153,0.7)]" />
                </div>

                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                    Current Status
                  </p>
                  <p className="text-xs font-bold text-gray-800 dark:text-white">
                    Always Learning
                  </p>
                </div>
              </div>

            </div>

            {/* Decorative Dots */}
            <div className="absolute top-8 right-[20%] w-4 h-4 rounded-full bg-fuchsia-500 shadow-[0_0_20px_rgba(217,70,239,0.7)] animate-pulse" />

            <div className="absolute bottom-8 left-[20%] w-3 h-3 rounded-full bg-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.7)] animate-pulse" />

          </div>

        </div>

        {/* Bottom Scroll Indicator */}
        <div className="mt-16 flex justify-center">
          <button
            onClick={() => handleScroll('#about')}
            className="group flex flex-col items-center gap-2 text-gray-400 hover:text-violet-500 transition-colors"
          >
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold">
              Scroll to Explore
            </span>

            <div className="w-8 h-12 rounded-full border border-gray-300 dark:border-white/15 flex justify-center pt-2 group-hover:border-violet-500 transition-colors">
              <ArrowDown size={14} className="animate-bounce" />
            </div>
          </button>
        </div>

      </div>
    </section>
  );
}

