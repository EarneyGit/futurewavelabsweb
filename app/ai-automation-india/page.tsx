import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AI automation planning guide for Indian teams | Future Wave Labs",
  description:
    "A practical starting point for Indian teams evaluating AI automation: choose a workflow, set review boundaries, map data, and test before rollout.",
  alternates: {
    canonical: "/ai-automation-india",
  },
  openGraph: {
    title: "AI automation planning guide for Indian teams",
    description:
      "A practical guide to selecting, testing, and governing an AI-assisted workflow.",
    url: "/ai-automation-india",
  },
};

const sourceLinks = [
  {
    id: 1,
    label: "Tamil Nadu Policy for Safe and Ethical AI",
    href: "https://www.dge.tn.gov.in/docs/TN_Policy_for_Safe_and_Ethical_AI.pdf",
  },
  {
    id: 2,
    label: "Digital Personal Data Protection Act, 2023",
    href: "https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023.pdf",
  },
];

export default function AiAutomationIndiaPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <header className="border-b border-white/10 bg-black/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
          <Link href="/" className="text-sm font-semibold tracking-wide text-white">
            Future Wave Labs
          </Link>
          <Link
            href="/#contact"
            className="rounded-full border border-red-400/70 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-500"
          >
            Discuss a project
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-5 py-14 md:px-8 md:py-20">
        <p className="mb-5 text-sm font-medium uppercase tracking-[0.18em] text-red-400">
          AI automation planning guide
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
          Start with one workflow you can check.
        </h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-white/75 md:text-xl">
          AI projects get vague quickly. A better first step is a narrow workflow with a clear owner, a known input, and a way to tell when the output is wrong. This guide is for teams in India deciding whether an AI-assisted process is worth building.
        </p>

        <section className="mt-14 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-sm font-medium text-red-300">Pick the repetitive part</p>
            <p className="mt-3 leading-7 text-white/70">
              Look for work that arrives in a repeatable format: lead enquiries, support requests, document intake, field updates, or internal knowledge questions.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-sm font-medium text-red-300">Keep a person in the loop</p>
            <p className="mt-3 leading-7 text-white/70">
              Decide which answers can be sent automatically and which need review. High-impact decisions should not depend on an unreviewed model response.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-sm font-medium text-red-300">Test it on real edge cases</p>
            <p className="mt-3 leading-7 text-white/70">
              Use examples that include missing information, unusual phrasing, and requests the system should refuse or escalate.
            </p>
          </div>
        </section>

        <section className="mt-20">
          <h2 className="text-3xl font-semibold">What a useful first release looks like</h2>
          <div className="mt-7 space-y-6 text-lg leading-8 text-white/75">
            <p>
              Keep the job specific. A support assistant might draft a reply from an approved knowledge base and pass it to an agent. A sales workflow might sort inbound enquiries, ask for missing details, and create a handoff for the team. A document workflow might extract fields for a reviewer to confirm.
            </p>
            <p>
              The point is not to make the system sound clever. It is to reduce a bottleneck without making the team less certain about what happened. Write down the input, the expected output, the person responsible for exceptions, and the signal that says the workflow is helping.
            </p>
          </div>
        </section>

        <section className="mt-20 rounded-3xl border border-red-500/30 bg-red-500/5 p-7 md:p-10">
          <h2 className="text-3xl font-semibold">A short discovery checklist</h2>
          <ol className="mt-7 space-y-4 text-lg leading-8 text-white/75">
            <li><span className="mr-3 text-red-300">01</span>Name the exact task and the team that owns it.</li>
            <li><span className="mr-3 text-red-300">02</span>List every system and data field the workflow would touch.</li>
            <li><span className="mr-3 text-red-300">03</span>Set a review or escalation rule before the workflow goes live.</li>
            <li><span className="mr-3 text-red-300">04</span>Run a small pilot and inspect the failures, not just the successful demos.</li>
            <li><span className="mr-3 text-red-300">05</span>Decide whether the result saves time, improves response quality, or should be stopped.</li>
          </ol>
        </section>

        <section className="mt-20">
          <h2 className="text-3xl font-semibold">Data and accountability are part of the build</h2>
          <div className="mt-7 space-y-6 text-lg leading-8 text-white/75">
            <p>
              Before connecting customer, employee, or partner data to an AI service, map what is being shared and why. Bring the people who own privacy, security, and the operating process into the conversation early. This is product work, not paperwork after the fact.
            </p>
            <p>
              Tamil Nadu&apos;s safe and ethical AI policy uses transparency and audit, accountability and legal issues, misuse protection, data deficit, ethics, and fairness as evaluation areas. That is a practical reminder to document the workflow, test for predictable failures, and keep an accountable owner.<a className="ml-1 text-red-300 underline underline-offset-4 hover:text-red-200" href="#sources">[1]</a>
            </p>
            <p>
              The Digital Personal Data Protection Act, 2023 provides the legal framework for digital personal-data processing in India. It is worth getting legal advice for your specific use case rather than treating a generic checklist as compliance advice.<a className="ml-1 text-red-300 underline underline-offset-4 hover:text-red-200" href="#sources">[2]</a>
            </p>
          </div>
        </section>

        <section className="mt-20">
          <h2 className="text-3xl font-semibold">Questions to ask before you build</h2>
          <div className="mt-7 space-y-5">
            <details className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <summary className="cursor-pointer text-lg font-medium">Should we start with a chatbot?</summary>
              <p className="mt-4 leading-7 text-white/70">
                Only if a conversational interface matches the job. For many teams, a behind-the-scenes workflow that prepares a draft, classifies a request, or moves an approved record is easier to measure and safer to pilot.
              </p>
            </details>
            <details className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <summary className="cursor-pointer text-lg font-medium">What should we measure?</summary>
              <p className="mt-4 leading-7 text-white/70">
                Measure the outcome that created the bottleneck: time to first response, review time per document, completion rate, error rate, or the number of cases escalated to a person. Avoid using the number of AI interactions as the main success metric.
              </p>
            </details>
          </div>
        </section>

        <section className="mt-20 border-t border-white/10 pt-10" id="sources">
          <h2 className="text-2xl font-semibold">Sources</h2>
          <ol className="mt-5 space-y-3 text-sm leading-6 text-white/65">
            {sourceLinks.map((source) => (
              <li key={source.id}>
                <a className="text-red-300 underline underline-offset-4 hover:text-red-200" href={source.href} target="_blank" rel="noreferrer">
                  [{source.id}] {source.label}
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16 rounded-3xl bg-white p-8 text-black md:p-10">
          <h2 className="text-3xl font-semibold">Have a workflow in mind?</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-black/70">
            Bring the current process, a few real examples, and the result you need. Future Wave Labs can help you turn that into a scoped AI, web, mobile, or software build conversation.
          </p>
          <Link href="/#contact" className="mt-7 inline-flex rounded-full bg-black px-5 py-3 font-medium text-white transition-colors hover:bg-black/80">
            Start a conversation
          </Link>
        </section>
      </article>
    </main>
  );
}
