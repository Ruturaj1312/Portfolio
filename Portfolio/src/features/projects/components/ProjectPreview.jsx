import {
  Activity,
  Award,
  Bell,
  BookOpen,
  Compass,
  CreditCard,
  FileText,
  GraduationCap,
  Lock,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Terminal,
  Truck,
  Users,
} from 'lucide-react';
import { useState } from 'react';

function ArchitectureMockup({ project }) {
  const { layoutType, badge, modules } = project.previewMeta;

  if (layoutType === 'delivery') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0B1325] via-[#0F1B33] to-[#08101E] p-4 text-slate-100">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400">
              <Truck className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono-tech text-[11px] font-semibold tracking-wide text-slate-200">
              FLASHLY ADMIN
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 font-mono-tech text-[10px] text-emerald-300">
            <Activity className="h-2.5 w-2.5" />
            Socket.IO Live
          </span>
        </div>

        <div className="my-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
            <PackageCheck className="h-3.5 w-3.5 text-blue-400" />
            <p className="mt-1.5 text-[11px] font-semibold text-white">Orders</p>
            <p className="text-[10px] text-slate-400">Single &amp; Bulk</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
            <MapPin className="h-3.5 w-3.5 text-cyan-400" />
            <p className="mt-1.5 text-[11px] font-semibold text-white">Riders</p>
            <p className="text-[10px] text-slate-400">Live Tracking</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
            <Bell className="h-3.5 w-3.5 text-indigo-400" />
            <p className="mt-1.5 text-[11px] font-semibold text-white">Settlements</p>
            <p className="text-[10px] text-slate-400">Commissions</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-1.5 border-t border-white/10 pt-2.5">
          <div className="flex flex-wrap gap-1">
            {modules.slice(0, 4).map((mod) => (
              <span
                key={mod}
                className="rounded-md bg-white/[0.06] px-2 py-0.5 font-mono-tech text-[10px] text-slate-300"
              >
                {mod}
              </span>
            ))}
          </div>
          <span className="font-mono-tech text-[10px] text-blue-300/80">{badge}</span>
        </div>
      </div>
    );
  }

  if (layoutType === 'erp') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#091526] via-[#0E2038] to-[#08111E] p-4 text-slate-100">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-300">
              <GraduationCap className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono-tech text-[11px] font-semibold tracking-wide text-slate-200">
              COLLEGE ERP SUITE
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-cyan-500/15 px-2 py-0.5 font-mono-tech text-[10px] text-cyan-200">
            <ShieldCheck className="h-2.5 w-2.5" />
            RBAC Enabled
          </span>
        </div>

        <div className="my-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
            <Users className="h-3.5 w-3.5 text-cyan-400" />
            <p className="mt-1.5 text-[11px] font-semibold text-white">Students</p>
            <p className="text-[10px] text-slate-400">Bulk Upload</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
            <CreditCard className="h-3.5 w-3.5 text-blue-400" />
            <p className="mt-1.5 text-[11px] font-semibold text-white">Finance</p>
            <p className="text-[10px] text-slate-400">Fee Collection</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
            <BookOpen className="h-3.5 w-3.5 text-sky-400" />
            <p className="mt-1.5 text-[11px] font-semibold text-white">Academics</p>
            <p className="text-[10px] text-slate-400">Attendance &amp; Lib</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-1.5 border-t border-white/10 pt-2.5">
          <div className="flex flex-wrap gap-1">
            {modules.slice(0, 4).map((mod) => (
              <span
                key={mod}
                className="rounded-md bg-white/[0.06] px-2 py-0.5 font-mono-tech text-[10px] text-slate-300"
              >
                {mod}
              </span>
            ))}
          </div>
          <span className="font-mono-tech text-[10px] text-cyan-300/80">{badge}</span>
        </div>
      </div>
    );
  }

  // IT & Cybersecurity Education visual for Technical Spark
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#07111F] via-[#0B1C30] to-[#060D1A] p-4 text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-cyan-500/15 blur-2xl"
      />
      <div className="relative flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-300">
            <ShieldCheck className="h-3.5 w-3.5" />
          </span>
          <span className="font-mono-tech text-[11px] font-semibold tracking-wide text-slate-200">
            TECHNICAL SPARK
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-blue-400/30 bg-blue-500/15 px-2 py-0.5 font-mono-tech text-[10px] text-blue-300">
          <Lock className="h-2.5 w-2.5" />
          Cybersecurity Hub
        </span>
      </div>

      <div className="relative my-3 grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
          <Terminal className="h-3.5 w-3.5 text-cyan-400" />
          <p className="mt-1.5 text-[11px] font-semibold text-white">Courses</p>
          <p className="text-[10px] text-slate-400">IT &amp; Security</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
          <Award className="h-3.5 w-3.5 text-blue-400" />
          <p className="mt-1.5 text-[11px] font-semibold text-white">Cert Prep</p>
          <p className="text-[10px] text-slate-400">Practice Exams</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
          <Compass className="h-3.5 w-3.5 text-emerald-400" />
          <p className="mt-1.5 text-[11px] font-semibold text-white">Mentorship</p>
          <p className="text-[10px] text-slate-400">1:1 Guidance</p>
        </div>
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-1.5 border-t border-white/10 pt-2.5">
        <div className="flex flex-wrap gap-1">
          {modules.slice(0, 4).map((mod) => (
            <span
              key={mod}
              className="inline-flex items-center gap-1 rounded-md bg-white/[0.06] px-2 py-0.5 font-mono-tech text-[10px] text-slate-300"
            >
              <FileText className="h-2.5 w-2.5 text-cyan-400/80" />
              {mod}
            </span>
          ))}
        </div>
        <span className="font-mono-tech text-[10px] text-cyan-300/80">{badge}</span>
      </div>
    </div>
  );
}

export function ProjectPreview({ project, className = 'aspect-[16/10]' }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#080D19] ${className}`}
    >
      {project.screenshot && !imgFailed ? (
        <img
          src={project.screenshot}
          alt={project.screenshotAlt || project.name}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <ArchitectureMockup project={project} />
      )}
    </div>
  );
}
