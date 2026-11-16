import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const skillGroups = [
  {
    category: 'Systems',
    blurb: 'Keeping Windows environments stable, managed and secure.',
    items: ['Windows Server', 'Active Directory', 'Group Policy', 'IT Support & Ticketing'],
  },
  {
    category: 'Networking',
    blurb: 'Designing and troubleshooting reliable connectivity.',
    items: ['TCP/IP', 'DNS / DHCP', 'VLANs', 'VPN & Remote Access'],
  },
  {
    category: 'Security',
    blurb: 'Watching for threats and responding fast.',
    items: ['Security Monitoring', 'Incident Response', 'MFA Integration'],
  },
  {
    category: 'Automation',
    blurb: 'Scripting away repetitive work.',
    items: ['PowerShell Scripting', 'Proactive Maintenance'],
  },
];

// Soft spotlight that follows the cursor inside a card.
const trackPointer = (e: React.MouseEvent<HTMLDivElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
};

const Skills: React.FC = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" ref={ref} className="py-32 bg-black text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1 }}
          className="mb-16"
        >
          <div className="text-neutral-400 tracking-widest text-sm mb-8">(03) SKILLS</div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-end">
            <h2 className="text-4xl md:text-5xl font-light leading-tight">
              Technical
              <br />
              <span className="text-neutral-500">Expertise</span>
            </h2>
            <p className="text-neutral-400 max-w-md lg:justify-self-end">
              Continuously learning and adapting to evolving IT environments to keep systems
              secure, stable, and efficient.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-800 border border-neutral-800">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.category}
              onMouseMove={trackPointer}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.12 }}
              className="group relative bg-black p-8 flex flex-col overflow-hidden"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    'radial-gradient(400px circle at var(--x, 50%) var(--y, 50%), rgba(255,255,255,0.06), transparent 60%)',
                }}
              />

              <div className="relative flex items-center justify-between mb-10">
                <span className="font-mono text-xs text-neutral-500">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="h-px w-8 bg-neutral-700 group-hover:w-16 group-hover:bg-white transition-all duration-500" />
              </div>

              <h3 className="relative text-2xl font-light mb-3">{group.category}</h3>
              <p className="relative text-sm text-neutral-500 leading-relaxed mb-8 lg:min-h-[3rem]">
                {group.blurb}
              </p>

              <ul className="relative">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 py-3 border-t border-neutral-900 text-neutral-300 group-hover:text-white transition-colors duration-300"
                  >
                    <span className="h-1 w-1 rounded-full bg-neutral-600 group-hover:bg-white transition-colors duration-300" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16"
        >
          <a
            href="#contact"
            className="inline-flex items-center text-white border-b border-white/40 pb-1 hover:text-neutral-400 hover:border-neutral-600 transition-colors duration-300"
          >
            Let's work together
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
