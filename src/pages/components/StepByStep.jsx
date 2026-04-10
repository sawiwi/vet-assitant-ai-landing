const StepByStep = () => {


  const steps = [
    {
      number: 1,
      title: 'Ask question',
      description: 'Text our AI about your pet’s current health or behavior.',
      icon: (
        <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 6.5h14v10H8.5L5 20V6.5Z" />
        </svg>
      ),
    },
    {
      number: 2,
      title: 'Get AI response',
      description: 'Vetty processes vast pet care knowledge to give instant advice.',
      icon: (
        <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="7" y="7.5" width="10" height="9" rx="1.8" />
          <path d="M9.5 4.8v2.7M14.5 4.8v2.7M4.8 10h2.3M16.9 10h2.3M9.8 11.1h4.4M9.8 13.7h2.7" />
        </svg>
      ),
    },
    {
      number: 3,
      title: 'Learn & Care',
      description: 'Follow the suggestions to ensure your pet is happy and healthy.',
      icon: (
        <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19s-6-3.8-6-8.3c0-2.1 1.6-3.7 3.6-3.7 1.2 0 2 .5 2.4 1.4.4-.9 1.2-1.4 2.4-1.4 2 0 3.6 1.6 3.6 3.7 0 4.5-6 8.3-6 8.3Z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#efefed] text-[#2e3535] font-sans">
      <main className="mx-auto max-w-[1560px] px-8 py-3 md:px-12 lg:px-16">

        <section className="mx-auto mt-8 max-w-[1500px] pb-16 md:mt-2 lg:mt-6">
          <div className="text-center">
            <h2 className="text-[38px] font-extrabold tracking-[-0.03em] text-[#2f3736]">
              Simple Steps to Peace of Mind
            </h2>
            <div className="mx-auto mt-5 h-[7px] w-[105px] rounded-full bg-[#87e6b7]" />
          </div>

          <div className="relative mt-1 grid grid-cols-1 gap-y-14 md:grid-cols-3 md:gap-x-8 lg:mt-12 lg:gap-x-12">
            <div className="pointer-events-none absolute left-1/2 top-[148px] hidden h-px w-[44%] -translate-x-1/2 border-t border-dashed border-[#d7dbd9] md:block" />
            {steps.map((step) => (
              <article key={step.number} className="relative flex flex-col items-center text-center">
                <div className="flex h-[92px] w-[92px] items-center justify-center rounded-full bg-[#e5e9e7] text-[#06784d] md:h-[104px] md:w-[104px] hover:scale-105 transition duration-300">
                  {step.icon}
                </div>

                <div className="relative z-10 mt-6 flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#06784d] text-[22px] font-extrabold text-white shadow-[0_2px_8px_rgba(6,120,77,0.12)]">
                  {step.number}
                </div>

                <h3 className="mt-7 text-[28px] font-extrabold tracking-[-0.03em] text-[#2f3736]">
                  {step.title}
                </h3>

                <p className="mt-4 max-w-[430px] text-[18px] leading-[1.45] text-[#666c6c]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default StepByStep;