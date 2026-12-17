'use client';

import { FaHtml5, FaCss3Alt, FaReact, FaGitAlt, FaGithub } from 'react-icons/fa6';
import { SiJavascript, SiTypescript, SiNextdotjs, SiTailwindcss, SiFirebase, SiSupabase, SiStripe } from 'react-icons/si';

const technologies = [
  { name: 'HTML5', Icon: FaHtml5, color: '#e34f26' },
  { name: 'CSS3', Icon: FaCss3Alt, color: '#60a5fa' },
  { name: 'JavaScript', Icon: SiJavascript, color: '#f7df1e' },
  { name: 'TypeScript', Icon: SiTypescript, color: '#3178c6' },
  { name: 'React', Icon: FaReact, color: '#61dafb' },
  { name: 'Next.js', Icon: SiNextdotjs, color: '#f5f5f5' },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#38bdf8' },
  { name: 'Firebase', Icon: SiFirebase, color: '#ffca28' },
  { name: 'Supabase', Icon: SiSupabase, color: '#3ecf8e' },
  { name: 'Stripe', Icon: SiStripe, color: '#a5a0ff' },
  { name: 'Git', Icon: FaGitAlt, color: '#f05032' },
  { name: 'GitHub', Icon: FaGithub, color: '#f5f5f5' },
];

export default function TechStack() {
  return (
    <div className="stack-marquee">
      <div className="stack-marquee__track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="stack-marquee__group" aria-hidden={copy === 1 ? true : undefined}>
            {technologies.map(({ name, Icon, color }) => (
              <li className="stack-chip" key={name}>
                <Icon size={22} color={color} aria-hidden="true" />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
