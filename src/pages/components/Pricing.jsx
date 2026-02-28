import React from "react";

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "€29",
      period: "/mo",
      description: "Perfect for small boutique clinics.",
      features: ["Up to 300 conversations /month", "24/7 Availability", "Available Website"],
      cta: "Get Started",
      variant: "outline",
    },
    {
      name: "Growth",
      price: "€59",
      period: "/mo",
      description: "Ideal for busy regional clinics.",
      features: [
        "Up to 1,000 conversations /month",
        "24/7 Availability",
        "Available Website",
        "Custom Clinic FAQ Configuration",
        "Analytics Dashboard",
        "Multi-language Support",
      ],
      cta: "Get Started",
      variant: "popular",
      badge: "MOST POPULAR",
    },
    {
      name: "Custom",
      priceText: "Enterprise",
      description: "For large clinic networks & hospitals.",
      features: [
        "Unlimited conversations",
        "Custom Knowledge Base",
        "Custom AI configuration",
        "Multi-language Support",
        'Integration support',
      ],
      cta: "Contact Sales",
      variant: "outline",
    },
  ];

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-3 text-base text-slate-500">
            Choose the plan that fits your clinic&apos;s volume.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {plans.map((p) => (
            <PlanCard key={p.name} plan={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PlanCard({ plan }) {
  const isPopular = plan.variant === "popular";

  return (
    <div
      className={[
        "relative rounded-3xl bg-white p-8",
        "ring-1 ring-slate-200 shadow-sm",
        "flex flex-col",
        isPopular ? "lg:-mt-4 lg:mb-4 shadow-[0_30px_80px_rgba(16,24,40,.18)]" : "",
      ].join(" ")}
    >
      {/* popular border highlight */}
      {isPopular && (
        <>
          <div className="pointer-events-none absolute inset-0 rounded-3xl ring-2 ring-emerald-700/90" />
          <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2">
            <span className="rounded-full bg-emerald-700 px-4 py-2 text-[11px] font-extrabold tracking-wider text-white">
              {plan.badge}
            </span>
          </div>
        </>
      )}

      <div>
        <h3 className="text-lg font-extrabold text-slate-900">{plan.name}</h3>

        {/* Price */}
        <div className="mt-3 flex items-end gap-2">
          {plan.priceText ? (
            <span className="text-4xl font-black text-slate-900">
              {plan.priceText}
            </span>
          ) : (
            <>
              <span className="text-5xl font-black leading-none text-slate-900">
                {plan.price}
              </span>
              <span className="pb-1 text-base text-slate-500">{plan.period}</span>
            </>
          )}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          {plan.description}
        </p>

        {/* Features */}
        <ul className="mt-7 space-y-4 text-sm text-slate-700">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-3">
              <CheckIcon />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <div className="mt-auto pt-10">
        <button
          className={[
            "w-full cursor-pointer rounded-full px-6 py-3 text-sm font-semibold",
            "transition focus:outline-none focus:ring-4",
            isPopular
              ? "bg-emerald-700 text-white hover:bg-emerald-800 focus:ring-emerald-200"
              : "bg-white text-slate-900 ring-1 ring-slate-300 hover:bg-slate-50 focus:ring-slate-200",
          ].join(" ")}
        >
          {plan.cta}
        </button>
      </div>

      {/* subtle inner padding border like the screenshot */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-slate-200/30" />
    </div>
  );
}

function CheckIcon() {
  return (
    <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-200">
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className="h-3.5 w-3.5 text-emerald-700"
        aria-hidden="true"
      >
        <path
          d="M16.25 5.75l-7.5 8.5-3.5-3.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default Pricing;