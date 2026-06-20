import Link from "next/link";
import { RequestAccessCta } from "./auth-ctas";
import { BrandMark } from "./brand-mark";
import { CtaLink } from "./cta-link";
import { LandingNav } from "./landing-nav";
import { Reveal } from "./reveal";

const wrap = "mx-auto max-w-[var(--maxw)] px-7";
const eyebrow = "font-mono text-xs tracking-[0.22em] uppercase text-brass";
const lightEyebrow =
  "font-mono text-xs tracking-[0.22em] uppercase text-[#9a6a23]";
const secH2 =
  "mt-4 font-serif text-[clamp(2rem,4.4vw,3.1rem)] font-medium leading-[1.08] tracking-tight";
const lede = "mt-[22px] max-w-[54ch] text-lg text-bone/70";

const audienceTags = [
  "First-time managers",
  "Mid-level directors",
  "Senior executives",
  "Healthcare administration",
  "Defense & aerospace",
  "High-growth tech",
  "Organizational L&D programs",
] as const;

const methodSteps = [
  {
    num: "01 / SURFACE",
    title: "You bring the friction",
    body: "A difficult report, a stalled decision, a conflict you can't name. You describe it in your own words.",
  },
  {
    num: "02 / EXAMINE",
    title: "It asks, not answers",
    body: "The coach responds with open, probing questions drawn from established coaching frameworks — never advice.",
  },
  {
    num: "03 / REFLECT",
    title: "You hear yourself",
    body: "Your own assumptions and blind spots come into view. The coach organizes the noise so you can see the pattern.",
  },
  {
    num: "04 / RETURN",
    title: "You close the loop",
    body: "You leave with a clearer decision you actually own — and the coach is there again next week when the next one lands.",
  },
] as const;

const theoryCards = [
  {
    label: "Constructive-developmental",
    title: "Building capacity for complexity",
    body: "Helps leaders examine the meaning they make of a situation, so they can hold greater ambiguity without being overwhelmed by it.",
  },
  {
    label: "Transformative learning",
    title: "Shifting the frame, not the facts",
    body: "Surfaces the assumptions a leader didn't know they were holding — the prerequisite for any real change in how they lead.",
  },
  {
    label: "Self-directed learning",
    title: "The leader owns the answer",
    body: "Because insight is reached rather than received, it sticks. Leaders act on conclusions they arrived at themselves.",
  },
  {
    label: "Experiential learning",
    title: "Reflection on real friction",
    body: "The curriculum is the leader's actual week. Every coaching loop turns a live problem into a developmental moment.",
  },
] as const;

const privacyItems = [
  {
    icon: (
      <>
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    title: "Private by default",
    body: "Each leader's account is sealed. Employers buy seats — they never get access to what's said inside them.",
  },
  {
    icon: <path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z" />,
    title: "Zero data retention",
    body: "Conversations are never fed back to train any model. Your reflections stay yours, full stop.",
  },
  {
    icon: (
      <>
        <rect x="3" y="4" width="8" height="16" rx="1" />
        <rect x="13" y="4" width="8" height="16" rx="1" />
      </>
    ),
    title: "Walled gardens",
    body: "Organizations see that adoption is healthy — logins, completed loops — but never a single line of what was written.",
  },
] as const;

function HeroContours() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 opacity-50" aria-hidden>
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <g fill="none" stroke="#c08a3e" strokeWidth="1" opacity="0.5">
          <path d="M-50 720 C 300 640, 560 760, 760 660 S 1180 560, 1500 660" />
          <path d="M-50 660 C 320 580, 580 700, 780 600 S 1180 500, 1500 600" />
          <path d="M-50 600 C 340 520, 600 640, 800 540 S 1180 440, 1500 540" />
          <path d="M-50 540 C 360 470, 620 580, 820 480 S 1180 390, 1500 480" />
          <path d="M-50 480 C 380 420, 640 520, 840 430 S 1180 350, 1500 430" />
        </g>
        <g fill="none" stroke="#f2eee4" strokeWidth="1" opacity="0.06">
          <path d="M-50 300 C 300 240, 560 360, 760 280 S 1180 200, 1500 280" />
          <path d="M-50 240 C 320 190, 580 300, 780 220 S 1180 150, 1500 220" />
          <path d="M-50 180 C 340 140, 600 240, 800 170 S 1180 110, 1500 170" />
        </g>
      </svg>
    </div>
  );
}

export function LandingPage() {
  return (
    <>
      <LandingNav />

      <header id="top" className="relative flex min-h-screen items-center overflow-hidden">
        <HeroContours />
        <div
          className="pointer-events-none absolute top-[18%] right-[12%] z-[1] h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(192,138,62,.16),transparent_68%)] blur-[6px]"
          aria-hidden
        />
        <div className={`${wrap} relative z-[2] pt-[120px] pb-20`}>
          <Reveal className="mb-[26px] flex flex-wrap items-center gap-[14px]">
            <span className="h-[7px] w-[7px] rounded-full bg-brass shadow-[0_0_0_4px_rgba(192,138,62,.18)]" />
            <span className="font-mono text-xs tracking-[0.18em] text-bone/55">
              BEARING 35.2°N · KASSERINE PASS · 1943
            </span>
          </Reveal>
          <Reveal delay={70}>
            <h1 className="mb-2 max-w-[14ch] font-serif text-[clamp(2.7rem,7vw,5.2rem)] font-medium leading-[1.08] tracking-tight">
              A coach that only asks the{" "}
              <em className="text-brass-bright italic">right question.</em>
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-[22px] mb-9 max-w-[30ch] font-serif text-[clamp(1.15rem,2.4vw,1.6rem)] leading-snug text-bone/74 italic">
              A private Socratic coach for every leader in your organization — not
              just the ones at the top. It never hands over the answer. It helps you
              find your own.
            </p>
          </Reveal>
          <Reveal delay={210} className="flex flex-wrap items-center gap-4">
            <RequestAccessCta />
            <CtaLink href="#method" variant="ghost">
              See how it works
            </CtaLink>
          </Reveal>
        </div>
        <div
          className={`${wrap} absolute right-0 bottom-[30px] left-0 z-[2] hidden items-end justify-between md:flex`}
        >
          <span className="font-mono text-[11.5px] tracking-[0.14em] text-bone/40 uppercase">
            Built on a hard lesson in leadership
          </span>
          <span className="font-mono text-[11.5px] tracking-[0.14em] text-bone/40 uppercase">
            Scroll ↓
          </span>
        </div>
      </header>

      <section className="bg-sand py-[108px] text-ink" id="origin">
        <div className={wrap}>
          <Reveal className="mb-14 max-w-[62ch]">
            <span className={lightEyebrow}>The origin</span>
            <h2 className={secH2}>The lesson that named this company.</h2>
          </Reveal>
          <div className="grid items-start gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <Reveal>
              <p className="font-serif text-[clamp(1.5rem,3vw,2.15rem)] leading-[1.32] font-normal">
                In February 1943, American forces met a hard defeat at Kasserine Pass.
                The reckoning that followed pointed to a single cause:{" "}
                <em className="text-[#9a6a23] italic">
                  junior leaders who had never been developed to lead.
                </em>
              </p>
            </Reveal>
            <Reveal delay={70} className="origin-body">
              <p className="mb-[18px] text-ink/82">
                The failure wasn&apos;t strategy or equipment. It was that capable
                leadership had never been built below the top ranks — so when
                complexity arrived, it had nowhere to land.
              </p>
              <p className="mb-[18px] text-ink/82">
                The fix was systemic: develop leaders at every level, deliberately,
                before the pressure comes. That principle holds in every organization,
                not just an army.
              </p>
              <div className="mt-[30px] border-l-2 border-brass py-1 pl-[22px]">
                <span className="mb-2 block font-mono text-xs tracking-[0.14em] text-[#9a6a23] uppercase">
                  Why it matters now
                </span>
                <p className="text-[15.5px] text-ink/78">
                  Most companies can afford an executive coach for the C-suite. Almost
                  none can afford one for 500 mid-level managers. That gap is exactly
                  where leadership fails — and exactly where we work.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-[108px]" id="method">
        <div className={wrap}>
          <Reveal className="mb-14 max-w-[62ch]">
            <span className={eyebrow}>The method · Socratic by design</span>
            <h2 className={secH2}>It questions. It never lectures.</h2>
            <p className={lede}>
              Most AI gives you an answer in three seconds. That&apos;s the opposite
              of growth. The Kasserine coach is built to withhold the answer and
              return the harder, more useful thing: a question that makes you think.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
            {methodSteps.map((step, i) => (
              <Reveal key={step.num} delay={(i % 4) * 70} className="bg-ink p-[34px_28px] transition-colors hover:bg-slate">
                <div className="mb-[18px] font-mono text-xs tracking-[0.1em] text-brass">
                  {step.num}
                </div>
                <h3 className="mb-2.5 font-serif text-[1.32rem] font-medium leading-[1.08]">
                  {step.title}
                </h3>
                <p className="text-[15px] text-bone/66">{step.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate py-[120px] text-center" id="ask">
        <div className={wrap}>
          <Reveal>
            <span className={`${eyebrow} mb-[30px] block`}>What it sounds like</span>
          </Reveal>
          <Reveal delay={70}>
            <p className="mx-auto max-w-[20ch] font-serif text-[clamp(1.6rem,4vw,2.9rem)] leading-[1.32] font-normal text-bone italic">
              &ldquo;What would have to be true for that to be the right call?&rdquo;
            </p>
          </Reveal>
          <Reveal delay={140}>
            <p className="mx-auto mt-[30px] max-w-[20ch] font-serif text-[clamp(1.6rem,4vw,2.9rem)] leading-[1.32] font-normal text-bone/42 italic">
              &ldquo;Whose perspective are you leaving out of this?&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-[108px]" id="theory">
        <div className={wrap}>
          <Reveal className="mb-14 max-w-[62ch]">
            <span className={eyebrow}>The rigor</span>
            <h2 className={secH2}>Grounded in how adults actually learn.</h2>
            <p className={lede}>
              The interface could be copied in a weekend. The thinking behind it
              cannot. Every question the coach asks is framed by decades of research
              on adult development — not generic chatbot advice.
            </p>
          </Reveal>
          <div className="grid gap-[34px] md:grid-cols-2">
            {theoryCards.map((card, i) => (
              <Reveal
                key={card.label}
                delay={(i % 4) * 70}
                className="border-t border-[var(--line)] pt-[26px]"
              >
                <span className="mb-3.5 block font-mono text-[11.5px] tracking-[0.16em] text-brass uppercase">
                  {card.label}
                </span>
                <h3 className="mb-2.5 font-serif text-[1.45rem] font-medium leading-[1.08]">
                  {card.title}
                </h3>
                <p className="text-[15.5px] text-bone/66">{card.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand py-[108px] text-ink" id="privacy">
        <div className={wrap}>
          <Reveal className="mb-14 max-w-[62ch]">
            <span className={lightEyebrow}>Privacy is the product</span>
            <h2 className={secH2}>
              A leader can only reflect honestly if no one is watching.
            </h2>
            <p className="mt-[22px] max-w-[54ch] text-lg text-ink/72">
              The moment a manager suspects HR or a CEO can read their session, the
              coaching is over. So we built the guarantees in from the start.
            </p>
          </Reveal>
          <div className="grid gap-10 md:grid-cols-3">
            {privacyItems.map((item, i) => (
              <Reveal key={item.title} delay={(i % 4) * 70}>
                <svg
                  className="mb-4 h-[30px] w-[30px] text-[#9a6a23]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden
                >
                  {item.icon}
                </svg>
                <h3 className="mb-2.5 font-serif text-[1.25rem] font-medium leading-[1.08]">
                  {item.title}
                </h3>
                <p className="text-[15px] text-ink/74">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[108px]" id="audience">
        <div className={wrap}>
          <Reveal className="mb-14 max-w-[62ch]">
            <span className={eyebrow}>Who it&apos;s for</span>
            <h2 className={secH2}>Every leader. Not just the corner office.</h2>
            <p className={lede}>
              From the first-time team lead to the senior executive, across any
              industry where the cost of an undeveloped leader is steep.
            </p>
          </Reveal>
          <Reveal className="mt-2 flex flex-wrap gap-3">
            {audienceTags.map((tag) => (
              <span
                key={tag}
                className="rounded-sm border border-[var(--line)] px-4 py-[9px] font-mono text-[12.5px] tracking-[0.05em] text-bone/78"
              >
                {tag}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-slate py-[108px]" id="pricing">
        <div className={wrap}>
          <Reveal className="mb-14 max-w-[62ch]">
            <span className={eyebrow}>Pricing</span>
            <h2 className={secH2}>One coach for the whole bench.</h2>
            <p className={lede}>
              Priced so leadership development can finally reach past the executive
              tier without a per-hour coaching bill.
            </p>
          </Reveal>
          <div className="mt-2.5 grid gap-6 md:grid-cols-2">
            <Reveal className="relative rounded border border-[var(--line)] bg-ink p-[38px_34px]">
              <span className="mb-[18px] block font-mono text-[11px] tracking-[0.16em] text-brass uppercase">
                Individual
              </span>
              <div className="font-serif text-[2.6rem] leading-none">
                $30
                <small className="font-sans text-base text-bone/55">
                  {" "}
                  / leader / month
                </small>
              </div>
              <h3 className="mt-[18px] mb-2 font-serif text-[1.3rem] font-medium leading-[1.08]">
                For the individual leader
              </h3>
              <ul className="my-[22px] mb-7 list-none">
                {[
                  "Private, always-available coach",
                  "Month-to-month, cancel anytime",
                  "Full Socratic framework library",
                  "Weekly reflection prompts",
                ].map((item) => (
                  <li
                    key={item}
                    className="border-b border-[var(--line)] py-2 text-[15px] text-bone/72 before:mr-2.5 before:text-brass before:content-['—']"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <RequestAccessCta variant="ghost">
                Start a conversation
              </RequestAccessCta>
            </Reveal>
            <Reveal
              delay={70}
              className="relative rounded border border-brass bg-ink p-[38px_34px]"
            >
              <span className="mb-[18px] block font-mono text-[11px] tracking-[0.16em] text-brass uppercase">
                Enterprise · most popular
              </span>
              <div className="font-serif text-[2.6rem] leading-none">
                $10,000
                <small className="font-sans text-base text-bone/55">
                  {" "}
                  / year · up to 100 seats
                </small>
              </div>
              <h3 className="mt-[18px] mb-2 font-serif text-[1.3rem] font-medium leading-[1.08]">
                For the organization
              </h3>
              <ul className="my-[22px] mb-7 list-none">
                {[
                  "Up to 100 leaders, one flat fee",
                  "Guided onboarding for every cohort",
                  "Anonymous adoption dashboard",
                  "Master Service Agreement & ZDR terms",
                ].map((item) => (
                  <li
                    key={item}
                    className="border-b border-[var(--line)] py-2 text-[15px] text-bone/72 before:mr-2.5 before:text-brass before:content-['—']"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <RequestAccessCta>Request enterprise access</RequestAccessCta>
            </Reveal>
          </div>
          <Reveal className="mt-6 max-w-[60ch] text-[13.5px] text-bone/45">
            A flat annual license keeps the decision inside a director&apos;s
            discretionary budget — roughly $8 per leader per month, a fraction of a
            single hour with a human executive coach.
          </Reveal>
        </div>
      </section>

      <section className="py-32 text-center" id="request">
        <div className={wrap}>
          <Reveal>
            <span className={eyebrow}>Request access</span>
          </Reveal>
          <Reveal delay={70}>
            <h2 className="mx-auto mt-[18px] max-w-[18ch] font-serif text-[clamp(2.1rem,5vw,3.4rem)] font-medium leading-[1.08] tracking-tight">
              Develop the leaders you can&apos;t afford to coach by hand.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mx-auto mt-6 max-w-[50ch] text-lg text-bone/70">
              Tell us a little about your organization and we&apos;ll be in touch
              about a pilot cohort.
            </p>
          </Reveal>
          <Reveal delay={210} className="mt-11">
            <RequestAccessCta className="min-w-[220px]" />
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-[var(--line)] py-12">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-[18px]`}>
          <Link
            href="#top"
            className="flex items-center gap-[11px] font-serif text-base tracking-wide"
          >
            <BrandMark className="h-[22px] w-[22px] shrink-0" />
            The Kasserine Project
          </Link>
          <span className="font-mono text-[11.5px] tracking-[0.1em] text-bone/40">
            © 2026 · A Socratic coach for every leader
          </span>
        </div>
      </footer>
    </>
  );
}
