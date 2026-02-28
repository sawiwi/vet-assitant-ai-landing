import React from "react";

const Hero =()=> {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* LEFT */}
          <div>
            <div className="inline-flex items-center rounded-full bg-emerald-50 px-4 py-2 text-xs font-semibold tracking-wide text-emerald-700 ring-1 ring-emerald-100">
              ETHICAL AI FOR VETERINARY CARE
            </div>

            <h1 className="mt-6 text-5xl font-black leading-[1.02] tracking-tight text-slate-900 sm:text-6xl">
              AI Educational
              <br />
              Assistant for
              <br />
              Veterinary Clinics
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-500">
              Reduce repetitive client inquiries and provide 24/7 educational
              support — responsibly and ethically.
            </p>

            <div className="mt-8 flex  justify-center flex-wrap gap-3">
              <button className="cursor-pointer rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-200">
                Request Demo
              </button>

              <button className="cursor-pointer rounded-full bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-200 focus:outline-none focus:ring-4 focus:ring-slate-200">
                Calculate Pricing
              </button>
            </div>

            <div className="mt-8 mx-auto flex justify-center items-center gap-3 text-sm text-slate-500">
              <div className="flex -space-x-2">
                <Avatar initials="A" />
                <Avatar initials="M" />
              </div>
              <span className="font-medium">
                Trusted by 50+ clinics across Ireland &amp; Chile
              </span>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative">
            {/* tarjeta grande de fondo */}
            <div className="rounded-3xl bg-slate-50 p-6 ring-1 ring-slate-100 shadow-soft">
              <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-100">
                <div className="space-y-5">
                  {/* mensaje usuario 1 */}
                  <ChatRow
                    side="left"
                    bubble={
                      "Hi! Is it okay if my dog eats a small piece of dark chocolate? He just grabbed a bit from the table."
                    }
                  />

                  {/* respuesta verde */}
                  <div className="flex justify-end">
                    <div className="relative w-full hover:scale-105 transition-transform duration-200 max-w-md rounded-2xl bg-emerald-700 p-5 text-sm leading-relaxed text-white shadow-md">
                      <p>
                        Chocolate is toxic to dogs. Please contact your
                        veterinarian or an emergency clinic immediately. This
                        requires professional medical attention.
                      </p>

                      <div className="mt-4 flex items-center gap-2 border-t border-emerald-600/60 pt-3 text-[11px] font-semibold tracking-wider text-emerald-50">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600/70">
                          ⚠️
                        </span>
                        <span>MEDICAL EMERGENCY REDIRECTION</span>
                      </div>

                      {/* “botón” flotante con estrellitas (decorativo) */}
                      <div className="absolute -right-4 top-1/2 hidden -translate-y-1/2 sm:block">
                        <div className="grid h-10 w-10 place-items-center rounded-full bg-emerald-700 text-white shadow-md ring-4 ring-white">
                          ✦
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* mensaje usuario 2 */}
                  <ChatRow
                    side="left"
                    bubble={
                      "Thank you, I'll call them now. What about regular maintenance like tooth brushing?"
                    }
                  />
                </div>
              </div>
            </div>

            {/* glow suave decorativo */}
            <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-emerald-100/40 via-transparent to-sky-100/30 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Avatar({ initials }) {
  return (
    <div className="grid h-9 w-9 place-items-center rounded-full bg-slate-200 text-xs font-bold text-slate-600 ring-2 ring-white">
      {initials}
    </div>
  );
}

function ChatRow({ side = "left", bubble }) {
  const isLeft = side === "left";
  return (
    <div className={`flex items-start gap-3 ${isLeft ? "" : "justify-end"}`}>
      {isLeft && (
        <div className="grid h-9 w-9 px-3 place-items-center rounded-full bg-emerald-100 text-emerald-700 ring-2 ring-white hover:scale-105 transition-transform duration-200">
          <span className="text-sm">👤</span>
        </div>
      )}

      <div
        className={`max-w-md rounded-2xl bg-white px-4 py-3 text-sm leading-relaxed text-slate-700 hover:scale-105 transition-transform duration-300 shadow-sm ring-1 ring-slate-100  ${
          isLeft ? "" : "bg-slate-900 text-white"
        }`}
      >
        {bubble}
      </div>

      {!isLeft && (
        <div className="grid h-9 w-9 place-items-center rounded-full bg-slate-900 text-white ring-2 ring-white hover:scale-105 transition-transform duration-200">
          🤖
        </div>
      )}
    </div>
  );
}

export default Hero;