import LeadForm from "@/components/LeadForm";

const FEATURES = [
  {
    title: "Streamlined Lab Operations",
    body: "Streamline and centralize your lab operations with Quartzy's intuitive all-in-one platform, reducing administrative tasks and increasing efficiency.",
  },
  {
    title: "Enhanced Collaboration",
    body: "Foster seamless collaboration among lab members with Quartzy's shared workspace, facilitating communication, sample tracking, and project management.",
  },
  {
    title: "Simplified Procurement",
    body: "Simplify procurement processes with Quartzy's integrated marketplace, allowing easily ordering, tracking, and management of lab supplies and inventory.",
  },
];

const ORGS = [
  ["Stanford", "MEDICINE"],
  ["Plexium"],
  ["UNIVERSITY", "OF VIRGINIA"],
  ["CORVUS", "PHARMACEUTICALS"],
  ["ALKAHEST"],
  ["epic sciences", "THE POWER OF CLARITY"],
  ["CAPSIDA", "BIOTHERAPEUTICS"],
  ["XERION", "ADVANCED BATTERY CORP"],
];

function CheckIcon() {
  return (
    <span className="mt-0.5 flex h-[22px] w-[22px] flex-none items-center justify-center rounded-full border-2 border-brand">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#F15A29"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[12px] w-[12px]"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </span>
  );
}

export default function Home() {
  return (
    <main className="flex-1">
      {/* HERO */}
      <section className="relative overflow-hidden bg-page px-[6%] pb-20 pt-12 lg:pb-24">
        {/* decorative circle behind the form card */}
        <div className="pointer-events-none absolute right-[5%] top-10 z-0 hidden h-[440px] w-[440px] rounded-full bg-[#E9E9E9] lg:block" />

        <div className="relative z-10 mx-auto grid max-w-[1500px] grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* LEFT */}
          <div>
            <div className="text-[28px] font-extrabold tracking-[5px] text-brand">
              QUARTZY
            </div>
            <div className="my-5 h-1 w-10 bg-brand" />
            <div className="mb-4 text-[13px] font-bold tracking-[2px] text-brand">
              THE PLATFORM
            </div>
            <h1 className="mb-8 max-w-[520px] text-[32px] font-extrabold leading-[1.05] tracking-[-1px] text-ink sm:text-[40px] lg:text-[46px]">
              The all-in-one platform for the best run labs
            </h1>

            <div className="flex flex-col gap-5">
              {FEATURES.map((f) => (
                <div key={f.title} className="flex max-w-[560px] gap-[14px]">
                  <CheckIcon />
                  <div>
                    <h3 className="mb-1 text-[18px] font-extrabold text-ink">
                      {f.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-gray-text">
                      {f.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — form card */}
          <div className="w-full lg:justify-self-end">
            <div className="mx-auto w-full max-w-[440px] rounded-[10px] bg-white px-6 py-7 shadow-[0_24px_60px_rgba(0,0,0,0.10)] sm:px-8 sm:py-8">
              <LeadForm />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="bg-white px-[6%] pb-16 pt-14">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-start gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <h2 className="mb-8 text-[26px] font-extrabold text-ink sm:text-[30px]">
              Trusted by 10,000+ organizations
            </h2>
            <div className="grid grid-cols-2 items-center gap-x-8 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
              {ORGS.map(([name, sub]) => (
                <div
                  key={name}
                  className="flex min-h-10 flex-col items-center justify-center text-center text-[14px] font-bold text-[#555]"
                >
                  <span>{name}</span>
                  {sub && (
                    <small className="text-[10px] font-normal tracking-[1px] text-[#888]">
                      {sub}
                    </small>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[10px] bg-page px-8 py-8">
            <div className="mb-5 flex items-center gap-[14px]">
              <div className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-white text-xl text-[#6B4E9E] shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
                ♂
              </div>
              <div>
                <h4 className="text-[16px] font-extrabold text-ink">
                  Holland Pritchett
                </h4>
                <p className="mt-0.5 text-[14px] text-gray-text">
                  Lab Operations Manager, BIOMILQ
                </p>
              </div>
            </div>
            <blockquote className="text-[19px] italic leading-snug text-[#2A2A2A] sm:text-[20px]">
              &ldquo;The subscription essentially pays for itself with how much
              we&rsquo;ve saved on ordering lab supplies!&rdquo;
            </blockquote>
          </div>
        </div>
      </section>
    </main>
  );
}
