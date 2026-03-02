import React from "react";

const AskLandingSection =()=> {
  const quick = [
    {
      title: "Dietary advice",
      subtitle: '"What should I feed my kitten?"',
      icon: <ForkKnifeIcon className="h-5 w-5 text-orange-600" />,
      iconBg: "bg-orange-100",
    },
    {
      title: "Safety alerts",
      subtitle: '"Is chocolate toxic for dogs?"',
      icon: <AlertIcon className="h-5 w-5 text-red-600" />,
      iconBg: "bg-red-100",
    },
    {
      title: "Health symptoms",
      subtitle: '"Signs of dehydration in pets?"',
      icon: <DropletIcon className="h-5 w-5 text-blue-600" />,
      iconBg: "bg-blue-100",
    },
    {
      title: "Routine care",
      subtitle: '"Vaccination schedule for puppies?"',
      icon: <SyringeIcon className="h-5 w-5 text-emerald-700" />,
      iconBg: "bg-emerald-100",
    },
  ];

  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        {/* top icon */}
        <div className="flex justify-center">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 ring-1 ring-blue-100 shadow-sm">
            <ShieldIcon className="h-7 w-7 text-blue-600" />
          </div>
        </div>

        {/* heading */}
        <div className="mx-auto mt-6 max-w-3xl text-center">
          <h2 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            How can I help with your pet today?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-500">
            Your intelligent companion for professional pet health and wellness
            education.
          </p>
        </div>

        {/* search bar */}
        <div className="mx-auto mt-10 max-w-3xl">
          <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-slate-200">
            <SearchIcon className="h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Ask an educational question..."
              className="w-full bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
            />
            <button className="grid h-10 w-10 flex-none place-items-center rounded-full bg-blue-600 text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200">
              <ArrowRightIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* QUICK START label */}
        <div className="mx-auto mt-10 max-w-3xl">
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-200" />
            <div className="text-xs font-extrabold tracking-widest text-slate-400">
              QUICK START
            </div>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          {/* quick cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {quick.map((q) => (
              <QuickCard key={q.title} {...q} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function QuickCard({ title, subtitle, icon, iconBg }) {
  return (
    <button
      className={[
        "group w-full text-left gap-6 coursor-pointer",
        "rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200",
        "transition hover:-translate-y-0.5 hover:shadow-md",
        "focus:outline-none focus:ring-4 focus:ring-blue-100",
      ].join(" ")}
      type="button"
    >
      <div className="flex flex-row justify-start items-center gap-4 cursor-pointer">
        <div className={`grid h-10 w-10 place-items-center rounded-full ${iconBg}`}>
          {icon}
        </div>

        <div className="min-w-0">
          <div className="flex flex-col text-start items-center gap-3">
            <h3 className=" text-sm font-extrabold text-slate-900">
              {title}
            </h3>
            <p className=" text-xs text-slate-500">{subtitle}</p>
          </div>
        </div>
        <div className="flex justify-end text-end">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-slate-50 text-slate-400 ring-1 ring-slate-200 transition group-hover:bg-slate-100">
              <ExternalArrow className="h-4 w-4" />
            </span>
        </div>
      
      </div>
    </button>
  );
}

function MiniFeature({ icon, label }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-slate-400">{icon}</span>
      <span>{label}</span>
    </div>
  );
}

/* ---------- Icons (inline SVG) ---------- */

function ShieldIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2l8 4v6c0 5.2-3.4 9.7-8 10-4.6-.3-8-4.8-8-10V6l8-4z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M12 7v10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8.5 11h7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SearchIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M16.5 16.5L21 21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowRightIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 12h12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ExternalArrow({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 14l8-8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 6h6v6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1-2 2h4"
        stroke="currentColor"
        strokeWidth="0"
        opacity="0"
      />
    </svg>
  );
}

function ForkKnifeIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 3v8M9 3v8M7 7h2M8 11v10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14 3v8c0 1.7 1.3 3 3 3v7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AlertIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3l10 18H2L12 3z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M12 9v5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 17h.01"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DropletIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2s7 7.2 7 12.2A7 7 0 0 1 5 14.2C5 9.2 12 2 12 2z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 14.5c.6 1.8 2.2 3 4.1 3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SyringeIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 17l10-10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14 6l4 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M6 18l-1 1a2 2 0 0 0 3 3l1-1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9 15l-2-2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M16 8l-2-2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}



export default AskLandingSection;