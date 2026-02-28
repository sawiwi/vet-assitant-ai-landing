import React from "react";

const HowItWorks = ()=> {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        {/* Dark panel */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-950 px-6 py-14 shadow-[0_40px_120px_rgba(16,24,40,.25)] ring-1 ring-white/5 sm:px-12">
          {/* Watermark icon (top-right) */}
          <div className="pointer-events-none absolute right-6 top-6 hidden opacity-20 sm:block">
            <HeadGearIcon className="h-40 w-40 text-white" />
          </div>

          {/* Heading */}
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
              See How It Works
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              Try asking common questions. Notice how the AI provides education
              while maintaining a safe boundary for medical diagnostics.
            </p>
          </div>

          {/* Mock window */}
          <div className="mx-auto mt-10 max-w-4xl">
            <a href="https://vetassistantai.com/" target="_blank" 
            >
              <div 
            className="overflow-hidden cursor-pointer rounded-2xl bg-white shadow-2xl ring-1 ring-black/10"
              >
                {/* top bar */}
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <div className="flex items-center gap-2">
                  <Dot className="bg-red-500" />
                  <Dot className="bg-yellow-400" />
                  <Dot className="bg-green-500" />
                </div>

                <div className="tracking-widest text-end">
                    <h2 className="text-emerald-400 text-lg font-extrabold">Pet Care AI Assistant</h2>
                    <p className="text-sm font-base text-slate-300">Your friendly guide to dog care education</p>
                </div>
              </div>

              {/* content */}
              <div className="bg-white px-6 py-7 sm:px-10 sm:py-8">
                {/* assistant message */}
                <div className="flex items-start gap-4">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-emerald-100 text-emerald-700 ring-4 ring-white">
                    ✦
                  </div>

                  <div className="max-w-2xl text-start rounded-2xl bg-slate-50 px-5 py-4 text-sm leading-relaxed text-slate-800">
                        Hello! I'm your Pet Care AI Assistant. I can help you with:
                        <br/>
                        •General dog care and behavior
                        <br/>
                        •Breed information
                        <br/>
                        •Nutrition guidance
                        <br/>
                        •Product selection tips
                        <br/>
                        Important: I cannot diagnose illnesses, prescribe treatments, or replace professional veterinary care. For medical concerns or emergencies, please contact your veterinarian immediately.
                        </div>
                </div>

                {/* user bubble */}
                <div className="mt-10 flex justify-end">
                  <div className="rounded-full bg-[#3B82F6] px-6 py-4 text-sm font-medium text-white shadow-sm">
                    What should I look for in a healthy kitten&apos;s diet?
                  </div>
                </div>

                {/* spacer like screenshot */}
                <div className="h-28" />
              </div>

              {/* input bar */}
              <div className="flex items-center justify-between gap-4 border-t border-slate-200 px-6 py-5">
                <div className="text-sm text-slate-500">
                  Aske me about dog care...
                </div>

                <button className="grid h-11 w-11 place-items-center rounded-full bg-[#3B82F6] text-white shadow-sm hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-200">
                  <SendIcon className="h-5 w-5" />
                </button>
              </div>

              </div>
              
            </a>

            {/* note */}
            <p className="mt-6 text-center text-xs leading-relaxed text-white/35">
              Note: The AI automatically detects medical emergencies and provides
              your clinic&apos;s emergency contact info.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Dot({ className = "" }) {
  return <span className={`h-3 w-3 rounded-full ${className}`} />;
}

function SendIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 12l16-8-6.5 16-2.2-6.2L4 12z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M11.3 13.8L20 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HeadGearIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 128 128" fill="none" className={className} aria-hidden="true">
      {/* head outline */}
      <path
        d="M62 16c-22 0-40 18-40 40v20c0 9 4 17 10 23v13c0 6 5 11 11 11h30c6 0 11-5 11-11V98c12-7 20-20 20-35 0-26-21-47-47-47z"
        stroke="currentColor"
        strokeWidth="8"
        opacity="0.9"
      />
      {/* gear */}
      <path
        d="M93 44l4 3-2 6 2 5 6 1v6l-6 1-2 5 2 6-4 3-5-4-5 2-1 6h-6l-1-6-5-2-5 4-4-3 2-6-2-5-6-1v-6l6-1 2-5-2-6 4-3 5 4 5-2 1-6h6l1 6 5 2 5-4z"
        stroke="currentColor"
        strokeWidth="6"
      />
      <circle cx="85" cy="62" r="10" stroke="currentColor" strokeWidth="6" />
    </svg>
  );
}

export default HowItWorks