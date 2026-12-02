import { Check } from "lucide-react";
import { Link } from "@/components/ui/AppLink";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SeoContent } from "@/components/seo/SeoContent";
import { seoPages } from "@/content/seo";
import { industryPages } from "@/content/industryPages";

// Body of /industries/agencies-consultancies-law-firms, following the page
// rebuild handoff dated 03 December 2026. Headings, checklists and card
// titles shared with the rest of the site still come from industryPages.

// One line under each card, in the same order as industry.weHelp / industry.goodFor.
const helpDetails = [
  "Each account is reconciled monthly, so client money never blurs into firm revenue.",
  "See billable hours, collection rates, and profit in one monthly package.",
  "Clear figures for draws and distributions, based on your own partnership agreement.",
  "Year-end records organized for partnership, LLC, and S-corp returns.",
];

const fitDetails = [
  "Project billing, retainers, and utilization need to show up clearly in monthly reports.",
  "Media spend and contractor costs passed to clients stay separate from agency revenue.",
  "Solo attorneys, boutique practices, and multi-attorney firms that want clean books and reconciled trust records.",
];

const TEXT = "mt-4 text-base leading-relaxed text-fg-muted first:mt-0";

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-silver underline underline-offset-4 hover:text-fg">
      {children}
    </Link>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm text-fg-muted">
          <Check size={18} className="mt-0.5 shrink-0 text-silver" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-base text-fg-muted marker:text-silver">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function TextSection({
  eyebrow,
  title,
  tone,
  children,
}: {
  eyebrow: string;
  title: string;
  tone?: "raised";
  children: React.ReactNode;
}) {
  return (
    <Section tone={tone}>
      <SectionHeading eyebrow={eyebrow} title={title} />
      <Reveal className="mt-6 max-w-3xl">{children}</Reveal>
    </Section>
  );
}

export function LawFirmIndustryPage() {
  const industry = industryPages["agencies-consultancies-law-firms"];
  const seo = seoPages[industry.href];

  return (
    <>
      <PageHero
        eyebrow="Built for this industry"
        title={seo.h1 ?? industry.name}
        description={industry.positioning}
        moreDescription="Juris CFO provides law firm accounting for U.S. solo attorneys, small and growing practices, agencies, and consultancies. We cover bookkeeping, reconciliations, and monthly financial reporting, scoped around how your firm actually bills, collects, and holds client money."
        crumbs={[{ label: "Industries", href: "/industries" }, { label: industry.name }]}
      >
        <Button href="/contact" glow>
          Book a consultation
        </Button>
        <Button href="/services/compare" variant="secondary">
          See our services
        </Button>
      </PageHero>

      <TextSection eyebrow="Client Funds" title="How does trust accounting for law firms work?">
        <p className="text-base font-medium leading-relaxed text-fg">{seo.answer}</p>
        <p className={TEXT}>
          Trust accounting for law firms holds client money separately and records every entry against the specific
          client. IOLTA accounting rules vary by state, so check your state bar&apos;s rules.
        </p>
        <p className={TEXT}>
          Law firm trust accounting covers money a firm holds for clients or third parties, such as advance retainers,
          settlement proceeds, and deposits for filing fees. These funds sit in a dedicated trust or IOLTA account,
          never mixed with operating money, and every deposit and disbursement is recorded against the client it belongs
          to. ABA Model Rule 1.15 sets the general standard for safekeeping client property, and each state applies its
          own version.
        </p>
        <h3 className="mt-8 text-lg text-fg">What a three-way reconciliation checks</h3>
        <p className="mt-3 text-base leading-relaxed text-fg-muted">
          A common monthly control in IOLTA accounting compares three balances that should always agree:
        </p>
        <BulletList
          items={[
            "The trust account bank statement balance",
            "The firm's trust account book (journal) balance",
            "The total of all individual client ledger balances",
          ]}
        />
        <p className="mt-6 text-base leading-relaxed text-fg-muted">
          Juris CFO supports bookkeeping and reconciliation of trust records in line with the firm&apos;s own rules.
          Trust and IOLTA work is included only when it is confirmed in the written engagement scope. Juris CFO does not
          provide legal services or guarantee bar compliance.
        </p>
      </TextSection>

      <TextSection eyebrow="Firm Operations" title="Law firm bookkeeping, agencies and consultancies" tone="raised">
        <p className={TEXT}>
          Law firm bookkeeping best practices start with separate trust and operating accounts and monthly
          reconciliation. Agency bookkeeping and accounting for consultancies follow the same project-focused logic.
        </p>
        <p className={TEXT}>
          Bookkeeping for law firms means recording fees, retainers, client costs, payroll, and operating expenses in
          the right period and category, then reconciling every bank and credit-card account each month. Our legal
          bookkeeping services keep those records current, so your reports reflect what actually happened. For agencies
          and consultancies, the same discipline applies to client projects, retainers, and pass-through costs. See our
          full <A href="/bookkeeping">bookkeeping services</A>.
        </p>
        <CheckList
          items={[
            "Unbilled time and receivables reported monthly",
            "Utilization and realization tracked",
            "Retainers separated from earned revenue",
            "Pass-through costs kept apart from revenue",
          ]}
        />
        <p className="mt-6 text-base leading-relaxed text-fg-muted">
          If your books are behind, our legal bookkeeping services start with a catch-up phase that brings historical
          records up to date before regular monthly bookkeeping begins.
        </p>
      </TextSection>

      <TextSection eyebrow="Financial Reporting" title="Accounting for law firms and monthly reporting">
        <p className={TEXT}>
          Bookkeeping records transactions. Accounting reviews them and turns them into reports that firm leaders can
          use. Accounting for law firms should show what the practice earned, what it spent, what clients still owe, and
          how cash is moving. Our legal accounting services review reconciliations, flag unusual balances, and explain
          the results in plain language. Learn more about our <A href="/accounting">accounting services</A>.
        </p>
        <p className={TEXT}>A typical law firm financial reporting package includes:</p>
        <BulletList
          items={[
            "Profit and loss statement",
            "Balance sheet",
            "Cash flow summary",
            "Accounts receivable and payable aging",
            "Utilization and realization summary, where time data is available",
          ]}
        />
        <p className="mt-6 text-base leading-relaxed text-fg-muted">
          Law firm financial reporting is prepared within the agreed scope and is not an audit or assurance opinion.
        </p>
      </TextSection>

      <TextSection eyebrow="Cash & Planning" title="Law firm cash flow management" tone="raised">
        <p className={TEXT}>
          A practice can bill well and still run short of cash when invoices sit unpaid, contingency matters take months
          to settle, or payroll falls due before collections arrive. Law firm cash flow management starts with knowing
          when money is expected in and when it has to go out.
        </p>
        <p className={TEXT}>
          We support law firm financial management with receivables reporting, reviews of recurring costs, and
          short-term cash forecasts. Firms that need budgeting, deeper analysis, or ongoing oversight can add{" "}
          <A href="/controller-services">controller services</A> or <A href="/cfo-services">CFO services</A>.
        </p>
      </TextSection>

      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="Where it gets complicated"
              title="Common challenges in this industry"
              description="Most accounting problems in professional service firms start when money received gets confused with money earned."
            />
            <CheckList items={industry.challenges} />
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow="How we help"
              title="What that looks like in practice"
              description="Our legal accounting services are built around four areas, scoped to your firm's size and records."
            />
            <ul className="mt-6 flex flex-col gap-3">
              {industry.weHelp.map((item, i) => (
                <li key={item} className="rounded-control border border-line bg-canvas px-4 py-3">
                  <p className="text-sm text-fg">{item}</p>
                  <p className="mt-1 text-xs leading-relaxed text-fg-muted">{helpDetails[i]}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Good fit"
          title={`${industry.name} is a good fit if`}
          description="You run a professional services firm where time, retainers, or client funds drive the numbers."
        />
        <Reveal staggerChildren className="mt-6 grid gap-3 sm:grid-cols-3">
          {industry.goodFor.map((item, i) => (
            <div key={item} className="rounded-control border border-line bg-raised p-5">
              <p className="text-sm text-fg">{item}</p>
              <p className="mt-2 text-xs leading-relaxed text-fg-muted">{fitDetails[i]}</p>
            </div>
          ))}
        </Reveal>
        <p className="mt-6 text-base leading-relaxed text-fg-muted">
          Not sure yet? See <A href="/why-juris">why Juris CFO</A> works well for professional service firms.
        </p>
      </Section>

      <SeoContent path={industry.href} part="faq" />
    </>
  );
}
