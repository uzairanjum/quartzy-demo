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
    <span className="mt-0.5 flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full border-2 border-brand">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#F15A29"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[14px] w-[14px]"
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
      <section className="relative overflow-hidden bg-page px-[6%] pb-28 pt-16 lg:pb-32">
        {/* decorative circle behind the form card */}
        <div className="pointer-events-none absolute right-[5%] top-8 z-0 hidden h-[520px] w-[520px] rounded-full bg-[#E9E9E9] lg:block" />

        <div className="relative z-10 mx-auto grid max-w-[1500px] grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* LEFT */}
          <div>
            <div className="text-[34px] font-extrabold tracking-[6px] text-brand">
              QUARTZY
            </div>
            <div className="my-7 h-1 w-12 bg-brand" />
            <div className="mb-5 text-[14px] font-bold tracking-[2px] text-brand">
              THE PLATFORM
            </div>
            <h1 className="mb-12 max-w-[620px] text-[40px] font-extrabold leading-[1.05] tracking-[-1px] text-ink sm:text-[52px] lg:text-[62px]">
              The all-in-one platform for the best run labs
            </h1>

            <div className="flex flex-col gap-7">
              {FEATURES.map((f) => (
                <div key={f.title} className="flex max-w-[640px] gap-[18px]">
                  <CheckIcon />
                  <div>
                    <h3 className="mb-2 text-[21px] font-extrabold text-ink">
                      {f.title}
                    </h3>
                    <p className="text-[17px] leading-relaxed text-gray-text">
                      {f.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — form card */}
          <div className="w-full lg:justify-self-end">
            <div className="mx-auto w-full max-w-[520px] rounded-[10px] bg-white px-7 py-9 shadow-[0_24px_60px_rgba(0,0,0,0.10)] sm:px-11 sm:py-12">
              <LeadForm />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="bg-white px-[6%] pb-24 pt-20">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-start gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <h2 className="mb-12 text-[32px] font-extrabold text-ink sm:text-[38px]">
              Trusted by 10,000+ organizations
            </h2>
            <div className="grid grid-cols-2 items-center gap-x-8 gap-y-11 sm:grid-cols-3 lg:grid-cols-4">
              {ORGS.map(([name, sub]) => (
                <div
                  key={name}
                  className="flex min-h-12 flex-col items-center justify-center text-center text-[15px] font-bold text-[#555]"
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

          <div className="rounded-[10px] bg-page px-10 py-10">
            <div className="mb-6 flex items-center gap-[18px]">
              <div className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-white text-2xl text-[#6B4E9E] shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
                ♂
              </div>
              <div>
                <h4 className="text-[18px] font-extrabold text-ink">
                  Holland Pritchett
                </h4>
                <p className="mt-0.5 text-[15px] text-gray-text">
                  Lab Operations Manager, BIOMILQ
                </p>
              </div>
            </div>
            <blockquote className="text-[22px] italic leading-snug text-[#2A2A2A] sm:text-[24px]">
              &ldquo;The subscription essentially pays for itself with how much
              we&rsquo;ve saved on ordering lab supplies!&rdquo;
            </blockquote>
          </div>
        </div>
      </section>
    </main>
  );
}
