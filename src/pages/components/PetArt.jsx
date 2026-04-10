const PetArt =() =>{
  const features = [
    {
      title: "Pet Image Generation",
      description:
        "Create stunning artistic portraits of your pets in various styles like watercolor, cyberpunk, or oil painting.",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3v4" />
          <path d="M12 17v4" />
          <path d="M3 12h4" />
          <path d="M17 12h4" />
          <path d="M5.6 5.6l2.8 2.8" />
          <path d="M15.6 15.6l2.8 2.8" />
          <path d="M18.4 5.6l-2.8 2.8" />
          <path d="M8.4 15.6l-2.8 2.8" />
        </svg>
      ),
    },
    {
      title: "Smart Recommendations",
      description:
        "Vetty learns from your pet’s history to suggest relevant activities and health checkups.",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 16l4-4 3 3 6-7 3 3" />
          <path d="M4 20h16" />
        </svg>
      ),
    },
    {
      title: "Fast Experience",
      description:
        "Near-instant processing ensures you get the help you need without waiting.",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="currentColor"
        >
          <path d="M13 2L6 13h5l-1 9 8-12h-5l0-8z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="w-full bg-[#efefed] px-3 py-4 md:px-6 md:py-6">
      <div className="relative mx-auto grid min-h-[690px] max-w-[1500px] overflow-hidden rounded-[34px] bg-[#003b2f] px-8 py-10 md:px-14 md:py-14 lg:grid-cols-[1.05fr_1fr] lg:px-16 lg:py-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_30%,rgba(4,95,73,0.22),transparent_38%),radial-gradient(circle_at_85%_85%,rgba(18,117,89,0.18),transparent_28%)]" />

        <div className="absolute right-0 top-[95px] hidden h-[520px] w-[520px] bg-[rgba(109,190,163,0.12)] [clip-path:polygon(8%_0,100%_0,100%_100%,58%_58%)] lg:block" />

        <div className="relative z-10 flex max-w-[580px] flex-col justify-center py-6 lg:py-10">
          <div className="mb-7 inline-flex w-fit rounded-full border border-[rgba(170,235,208,0.22)] bg-[rgba(255,255,255,0.03)] px-4 py-2 text-[13px] font-semibold uppercase tracking-wide text-[#9be7c6]">
            WHAT’S NEW
          </div>

          <h2 className="max-w-[520px] text-[40px] font-extrabold leading-[1.05] tracking-[-0.04em] text-[#eef7f2] md:text-[56px]">
            Turn your pet into{" "}
            <span className="italic text-[#8fe9c2]">Art</span>
          </h2>

          <div className="mt-10 space-y-6">
            {features.map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[rgba(255,255,255,0.12)] text-[#dff7eb]">
                  {item.icon}
                </div>

                <div className="text-start">
                  <h3 className="text-[18px] font-bold leading-tight text-[#f1f8f3] md:text-[19px]">
                    {item.title}
                  </h3>
                  <p className="mt-1 max-w-[420px] text-[15px] leading-[1.35] text-[#9cb7ae] md:text-[16px]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:mt-0 lg:pl-8">
          <div className="col-span-1 row-span-1 mt-10 overflow-hidden rounded-[18px] shadow-[0_12px_30px_rgba(0,0,0,0.24)]">
            <img
              src="images/petArt/petArt4.png"
              alt="Dog portrait with crown"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="col-span-1 row-span-1 overflow-hidden rounded-[18px] shadow-[0_12px_30px_rgba(0,0,0,0.24)]">
            <img
              src="images/petArt/petArt3.jpeg"
              alt="Puppy portrait"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="col-span-1 row-span-1 overflow-hidden rounded-[18px] shadow-[0_12px_30px_rgba(0,0,0,0.24)]">
            <img
              src="images/petArt/petArt2.png"
              alt="Cat portrait"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="col-span-1 row-span-1 mt-2 overflow-hidden rounded-[18px] shadow-[0_12px_30px_rgba(0,0,0,0.24)]">
            <img
              src="images/petArt/petArt.jpeg"
              alt="Two dogs running"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default PetArt