import { CtaBand, PageHero, Placeholder, Section } from './ui'

type Module = { heading: string; placeholder: string; icon?: string }

/** Landing page for Knowledge & Engagement sections whose content SPM has not yet supplied. */
export function EngagementPage({
  title,
  standfirst,
  intro,
  modules,
  cards,
  cardsHeading,
}: {
  title: string
  standfirst: string
  intro: string
  modules: Module[]
  cards: string[]
  cardsHeading: string
}) {
  return (
    <>
      <PageHero
        eyebrow="Knowledge & Engagement"
        title={title}
        crumbs={[{ label: 'Knowledge & Engagement' }, { label: title }]}
        standfirst={standfirst}
      />
      <Section>
        <div className="flex flex-col gap-gutter-sm max-w-prose">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">About</h2>
          <p className="font-mono text-body-md text-text-secondary">{intro}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {modules.map((m) => (
            <div key={m.heading} className="flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-headline-sm text-deep-navy">{m.heading}</h3>
              <Placeholder icon={m.icon}>{m.placeholder}</Placeholder>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="slate">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">{cardsHeading}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {[1, 2, 3].map((n) => (
            <article key={n} className="bg-surface border border-border-subtle rounded p-gutter-lg flex flex-col gap-gutter-sm">
              {cards.map((c, i) =>
                i === 1 ? (
                  <h3 key={c} className="font-headline text-headline-sm text-text-primary">
                    {c}
                  </h3>
                ) : (
                  <span key={c} className="font-mono text-body-sm text-text-secondary">
                    {c}
                  </span>
                ),
              )}
            </article>
          ))}
        </div>
      </Section>
      <CtaBand title={`Interested in ${title}?`} body="Contact SPM Professionals for partnership, participation or registration enquiries." />
    </>
  )
}
