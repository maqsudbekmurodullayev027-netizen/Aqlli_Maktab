import React from 'react';
import {
  Atom,
  Award,
  BookOpen,
  Brain,
  Calculator,
  CheckCircle2,
  Compass,
  Cpu,
  Dna,
  Feather,
  Flame,
  FlaskConical,
  Globe2,
  HeartHandshake,
  Landmark,
  Languages,
  Leaf,
  MessageSquareText,
  Orbit,
  Rocket,
  Scale,
  ScrollText,
  Sigma,
  TrendingUp,
  Triangle,
  Trophy,
} from 'lucide-react';
import { QuestionVisual } from '../types/school';

export function SubjectIcon({
  name,
  className = 'w-5 h-5',
  style,
}: {
  name: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const map: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
    Calculator,
    Sigma,
    Triangle,
    BookOpen,
    Feather,
    Languages,
    MessageSquareText,
    Landmark,
    ScrollText,
    Globe2,
    Dna,
    FlaskConical,
    Atom,
    Cpu,
    Leaf,
    HeartHandshake,
    Scale,
    TrendingUp,
    Orbit,
    Brain,
    Rocket,
    Award,
    CheckCircle2,
    Compass,
    Trophy,
    Flame,
  };
  const Icon = map[name] || BookOpen;
  return <Icon className={className} style={style} />;
}

export function UserAvatar({
  avatar,
  fullName,
  sizeClass = 'w-10 h-10',
}: {
  avatar: string;
  fullName: string;
  sizeClass?: string;
}) {
  const [imgError, setImgError] = React.useState(false);
  const initials = fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('') || 'O‘';

  if ((avatar.startsWith('/') || avatar.startsWith('data:')) && !imgError) {
    return (
      <img
        src={avatar}
        alt={fullName}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${sizeClass} rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0`}
      />
    );
  }

  const bgMap: Record<string, string> = {
    'avatar-blue': 'bg-blue-600 text-white',
    'avatar-indigo': 'bg-indigo-600 text-white',
    'avatar-emerald': 'bg-emerald-600 text-white',
    'avatar-amber': 'bg-amber-600 text-white',
  };

  const bgClass = bgMap[avatar] || 'bg-blue-600 text-white';

  return (
    <div
      className={`${sizeClass} ${bgClass} rounded-full flex items-center justify-center font-display font-semibold text-sm shrink-0 select-none`}
      aria-label={fullName}
    >
      {initials}
    </div>
  );
}

function renderPolygon(cx: number, cy: number, r: number, sides: number) {
  const pts: string[] = [];
  for (let i = 0; i < sides; i++) {
    const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
    pts.push(`${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`);
  }
  return pts.join(' ');
}

export function QuestionDiagram({ visual }: { visual?: QuestionVisual }) {
  if (!visual) return null;

  if (visual.type === 'geometry-triangle') {
    const angles = (visual.data.angles as string[]) || [];
    const sides = (visual.data.sides as string[]) || [];
    const rightAngle = Boolean(visual.data.rightAngle);

    return (
      <div className="my-4 p-4 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex justify-center">
        <svg viewBox="0 0 260 160" className="w-64 h-40 text-slate-800 dark:text-slate-100">
          {rightAngle ? (
            <>
              <polygon
                points="45,130 45,30 205,130"
                fill="rgba(37, 99, 235, 0.12)"
                stroke="#2563EB"
                strokeWidth="2.5"
              />
              <polyline points="45,114 61,114 61,130" fill="none" stroke="#2563EB" strokeWidth="2" />
              <text x="20" y="85" fontSize="13" fill="currentColor" className="font-mono">{sides[0]}</text>
              <text x="112" y="148" fontSize="13" fill="currentColor" className="font-mono">{sides[1]}</text>
              <text x="135" y="72" fontSize="13" fill="#4F46E5" fontWeight="700" className="font-mono">{sides[2]}</text>
            </>
          ) : (
            <>
              <polygon
                points="40,132 220,132 145,28"
                fill="rgba(37, 99, 235, 0.12)"
                stroke="#2563EB"
                strokeWidth="2.5"
              />
              <text x="58" y="122" fontSize="12" fill="currentColor" className="font-mono">{angles[0]}</text>
              <text x="180" y="122" fontSize="12" fill="currentColor" className="font-mono">{angles[1]}</text>
              <text x="137" y="54" fontSize="13" fill="#4F46E5" fontWeight="700" className="font-mono">{angles[2]}</text>
            </>
          )}
        </svg>
      </div>
    );
  }

  if (visual.type === 'geometry-rect') {
    return (
      <div className="my-4 p-4 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex justify-center">
        <svg viewBox="0 0 260 150" className="w-64 h-36 text-slate-800 dark:text-slate-100">
          <rect
            x="45"
            y="25"
            width="170"
            height="95"
            rx="2"
            fill="rgba(79, 70, 229, 0.12)"
            stroke="#4F46E5"
            strokeWidth="2.5"
          />
          <text x="115" y="140" fontSize="13" fill="currentColor" className="font-mono">
            {String(visual.data.width || '')}
          </text>
          <text x="223" y="78" fontSize="13" fill="currentColor" className="font-mono">
            {String(visual.data.height || '')}
          </text>
        </svg>
      </div>
    );
  }

  if (visual.type === 'geometry-circle') {
    return (
      <div className="my-4 p-4 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex justify-center">
        <svg viewBox="0 0 220 150" className="w-56 h-36 text-slate-800 dark:text-slate-100">
          <circle
            cx="110"
            cy="75"
            r="52"
            fill="rgba(2, 132, 199, 0.12)"
            stroke="#0284C7"
            strokeWidth="2.5"
          />
          <line x1="110" y1="75" x2="162" y2="75" stroke="#0284C7" strokeWidth="2" strokeDasharray="4 2" />
          <circle cx="110" cy="75" r="3" fill="#0284C7" />
          <text x="122" y="68" fontSize="12" fill="currentColor" className="font-mono">
            R = {String(visual.data.radius || '')}
          </text>
        </svg>
      </div>
    );
  }

  if (visual.type === 'sequence-shapes') {
    const sidesList = visual.data.sidesList as number[] | undefined;
    const arrows = visual.data.arrows as number[] | undefined;

    return (
      <div className="my-4 p-4 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex justify-center">
        <svg viewBox="0 0 360 90" className="w-full max-w-md h-24 text-slate-800 dark:text-slate-100">
          {sidesList &&
            sidesList.map((sides, i) => (
              <g key={i}>
                <rect
                  x={12 + i * 88}
                  y={10}
                  width="70"
                  height="70"
                  rx="10"
                  fill="none"
                  stroke="rgba(148,163,184,0.4)"
                />
                <polygon
                  points={renderPolygon(47 + i * 88, 45, 22, sides)}
                  fill="rgba(109, 40, 217, 0.16)"
                  stroke="#6D28D9"
                  strokeWidth="2.5"
                />
              </g>
            ))}

          {arrows &&
            arrows.map((deg, i) => (
              <g key={i} transform={`translate(${47 + i * 88}, 45) rotate(${deg})`}>
                <rect
                  x="-35"
                  y="-35"
                  width="70"
                  height="70"
                  rx="10"
                  fill="none"
                  stroke="rgba(148,163,184,0.4)"
                  transform={`rotate(${-deg})`}
                />
                <line x1="0" y1="18" x2="0" y2="-16" stroke="#4F46E5" strokeWidth="3.5" strokeLinecap="round" />
                <polyline points="-9,-7 0,-18 9,-7" fill="none" stroke="#4F46E5" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ))}

          <rect
            x={12 + 3 * 88}
            y={10}
            width="70"
            height="70"
            rx="10"
            fill="rgba(79, 70, 229, 0.08)"
            stroke="#4F46E5"
            strokeDasharray="5 4"
            strokeWidth="2"
          />
          <text x={41 + 3 * 88} y="53" fontSize="24" fontWeight="700" fill="#4F46E5" className="font-display">
            ?
          </text>
        </svg>
      </div>
    );
  }

  if (visual.type === 'matrix-numbers') {
    const rows = (visual.data.rows as string[][]) || [];
    return (
      <div className="my-4 flex justify-center">
        <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
          {rows.flat().map((cell, idx) => (
            <div
              key={idx}
              className={`w-14 h-12 rounded-lg flex items-center justify-center font-mono text-base font-semibold border ${
                cell === '?'
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-slate-200 dark:border-slate-700'
              }`}
            >
              {cell}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visual.type === 'spatial-cube') {
    const top = String(visual.data.top ?? 2);
    const front = String(visual.data.front ?? 3);
    const right = String(visual.data.right ?? 1);
    return (
      <div className="my-4 p-4 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex justify-center">
        <svg viewBox="0 0 180 150" className="w-44 h-36 text-slate-800 dark:text-slate-100">
          {/* Top face */}
          <polygon points="90,18 145,45 90,72 35,45" fill="rgba(79,70,229,0.18)" stroke="#4F46E5" strokeWidth="2" />
          {/* Left/front face */}
          <polygon points="35,45 90,72 90,128 35,101" fill="rgba(37,99,235,0.14)" stroke="#4F46E5" strokeWidth="2" />
          {/* Right face */}
          <polygon points="90,72 145,45 145,101 90,128" fill="rgba(109,40,217,0.22)" stroke="#4F46E5" strokeWidth="2" />
          <text x="85" y="50" fontSize="15" fontWeight="700" fill="currentColor" className="font-mono">{top}</text>
          <text x="58" y="92" fontSize="15" fontWeight="700" fill="currentColor" className="font-mono">{front}</text>
          <text x="114" y="92" fontSize="15" fontWeight="700" fill="currentColor" className="font-mono">{right}</text>
        </svg>
      </div>
    );
  }

  return null;
}
