const PetParent = () => {
  return (
    <div className="min-h-screen bg-[#efefed] text-[#2e3535] font-sans">
      <main className="mx-auto max-w-[1560px] px-8 py-8 md:px-12 lg:px-16">
        <header className="mb-14 text-center">
          <h1 className="text-[36px] font-extrabold leading-tight tracking-[-0.03em] text-[#2f3736] md:text-[54px]">
            Empowering Every Pet Parent
          </h1>
          <p className="mt-3 text-[18px] font-medium text-[#646b6a] md:text-[20px]">
            Intelligent tools designed for the modern caregiver.
          </p>
        </header>

        <section className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:grid-rows-[260px_260px]">
          <article className="rounded-[42px] bg-[#f6f5f3] px-9 py-10 shadow-[0_0_0_1px_rgba(0,0,0,0.02)] lg:col-span-8 lg:row-span-1">
            <div className="grid h-full grid-cols-1 items-center gap-4 md:grid-cols-[1.05fr_1fr]">
              <div className="flex h-full flex-col justify-center">
                {/* <div className="mb-8 inline-flex h-12 w-12 items-center justify-center rounded-full text-[#0c7b4f]">
                  <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="M12 7.8v4.6l3 3" />
                  </svg>
                </div> */}
                <h2 className="text-[28px] font-extrabold tracking-[-0.03em] text-[#2f3736] md:text-[30px]">
                  24/7 Availability
                </h2>
                <p className="mt-5 max-w-[470px] text-[18px] leading-[1.45] text-[#666c6c]">
                  Peace of mind doesn’t have a schedule. Whether it’s 2 AM or
                  mid-afternoon, Vetty is here to listen and guide you through
                  your concerns.
                </p>
              </div>

              <div className="h-[196px] overflow-hidden rounded-[34px] md:h-[200px]">
                <img
                  src="https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=80"
                  alt="Golden dog resting"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </article>

          <article className="rounded-[42px] bg-[#03784c] px-8 py-10 text-white shadow-[0_0_0_1px_rgba(0,0,0,0.02)] lg:col-span-4 lg:row-span-1">
            <div className="flex h-full flex-col justify-center">
              {/* <div className="mb-8 inline-flex h-12 w-12 items-center justify-center rounded-full text-[#d7efe5]">
                <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 6c1.9 0 3.2 1.3 3.2 3.1 0 1.3-.6 2.1-1.5 3-.9.8-1.7 1.6-1.7 3.2" />
                  <circle cx="12" cy="14" r="6.8" />
                  <path d="M8.7 4.8c-.4-1-.2-2.1.5-2.8" />
                </svg>
              </div> */}
              <h2 className="text-[28px] font-extrabold tracking-[-0.03em] md:text-[30px]">
                Nutrition Guidance
              </h2>
              <p className="mt-5 max-w-[420px] text-[19px] leading-[1.45] text-[#dceee6]">
                Custom food advice based on your pet’s breed, age, and energy
                levels.
              </p>
            </div>
          </article>

          <article className="rounded-[42px] bg-[#c8d6f2] px-8 py-10 shadow-[0_0_0_1px_rgba(0,0,0,0.02)] lg:col-span-4 lg:row-span-1">
            <div className="flex h-full flex-col justify-center">
              {/* <div className="mb-8 inline-flex h-12 w-12 items-center justify-center rounded-full text-[#0f5ea0]">
                <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3.8a7.2 7.2 0 0 0-7.2 7.2c0 1.8.7 3.5 1.8 4.8V20l3-1.5c.8.3 1.6.4 2.4.4a7.2 7.2 0 1 0 0-14.4Z" />
                  <path d="M10.3 10.3h3.4v3.4h-3.4z" />
                  <path d="M12 8.4v-.1M15.6 12h.1M12 15.6v.1M8.4 12h-.1" />
                </svg>
              </div> */}
              <h2 className="text-[28px] font-extrabold tracking-[-0.03em] text-[#0f5ea0] md:text-[30px]">
                Behavior Tips
              </h2>
              <p className="mt-5 max-w-[360px] text-[19px] leading-[1.45] text-[#215e9a]">
                Understand why your cat is hiding or why your dog is barking
                more than usual.
              </p>
            </div>
          </article>

          <article className="rounded-[42px] bg-[#f6f5f3] px-8 py-8 shadow-[0_0_0_1px_rgba(0,0,0,0.02)] lg:col-span-8 lg:row-span-1">
            <div className="grid h-full grid-cols-1 items-center gap-8 md:grid-cols-[1fr_1.05fr]">
              <div className="order-2 h-[196px] overflow-hidden rounded-[34px] md:order-1 md:h-[200px]">
                <img
                  src="https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=1200&q=80"
                  alt="Gray cat close-up"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="order-1 flex h-full flex-col justify-center md:order-2">
                {/* <div className="mb-8 inline-flex h-12 w-12 items-center justify-center rounded-full text-[#9b5b16]">
                  <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h9v9H4z" />
                    <path d="M11 13h9v7h-9z" />
                    <path d="M7 17h10" />
                  </svg>
                </div> */}
                <h2 className="text-[28px] font-extrabold tracking-[-0.03em] text-[#2f3736] md:text-[30px]">
                  Answer Pet Questions
                </h2>
                <p className="mt-5 max-w-[470px] text-[19px] leading-[1.45] text-[#666c6c]">
                  From toxic plants to grooming rituals, ask anything and get
                  grounded, data-informed responses instantly.
                </p>
              </div>
            </div>
          </article>
        </section>

        <footer className="mx-auto mt-12 flex max-w-[760px] items-center justify-center gap-5 rounded-[22px] bg-[#e7eceb] px-8 py-5 text-center shadow-[0_0_0_1px_rgba(0,0,0,0.02)]">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#d24d43]">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="8.2" />
              <path d="M12 8.4v4.2" />
              <path d="M12 15.8h.01" />
            </svg>
          </div>
          <p className="text-[12px] font-medium leading-[1.45] text-[#666c6c] md:text-[14px]">
            Educational only, not a vet replacement. Always consult a
            professional for medical emergencies.
          </p>
        </footer>
      </main>
    </div>
  );
}
export default PetParent;