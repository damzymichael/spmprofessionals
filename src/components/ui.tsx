import * as L from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

/** Material Symbol names used across the site, mapped to lucide-react equivalents. */
const lucideMap: Record<string, LucideIcon> = {
  arrow_forward: L.ArrowRight,
  arrow_back: L.ArrowLeft,
  expand_more: L.ChevronDown,
  chevron_right: L.ChevronRight,
  search: L.Search,
  close: L.X,
  menu: L.Menu,
  play_arrow: L.Play,
  pause: L.Pause,
  format_quote: L.Quote,
  email: L.Mail,
  mail: L.Mail,
  contact_mail: L.Contact,
  school: L.GraduationCap,
  person: L.User,
  menu_book: L.BookOpen,
  auto_stories: L.BookOpenText,
  info: L.Info,
  handshake: L.Handshake,
  error: L.CircleAlert,
  description: L.FileText,
  download: L.Download,
  content_copy: L.Copy,
  check_circle: L.CircleCheck,
  workspace_premium: L.Award,
  work_history: L.History,
  verified: L.BadgeCheck,
  upload_file: L.Upload,
  trending_up: L.TrendingUp,
  target: L.Target,
  subject: L.AlignLeft,
  show_chart: L.ChartLine,
  send: L.Send,
  schedule: L.Clock,
  record_voice_over: L.Mic,
  rate_review: L.MessageSquareText,
  balance: L.Scale,
  policy: L.Scale,
  photo_library: L.Images,
  photo_camera: L.Camera,
  image: L.Image,
  person_add: L.UserPlus,
  map: L.Map,
  location_on: L.MapPin,
  library_books: L.Library,
  insights: L.Lightbulb,
  interests: L.Sparkles,
  how_to_reg: L.UserCheck,
  hourglass_empty: L.Hourglass,
  home: L.House,
  health_and_safety: L.HeartPulse,
  groups: L.Users,
  gavel: L.Gavel,
  fact_check: L.ListChecks,
  event: L.Calendar,
  edit_document: L.FilePen,
  eco: L.Leaf,
  check_box: L.SquareCheck,
  check: L.Check,
  cases: L.Briefcase,
  campaign: L.Megaphone,
  call: L.Phone,
  analytics: L.ChartColumn,
  monitoring: L.Activity,
  account_balance: L.Landmark,
  visibility: L.Eye,
  rocket: L.Rocket,
  engineering: L.HardHat,
  volunteer_activism: L.HandHeart,
  directions_car: L.Car,
  code: L.CodeXml,
  support_agent: L.Headset,
}

/**
 * Renders a lucide-react icon for a known name; falls back to Material Symbols only
 * when no lucide/react-icons equivalent exists. Size follows the text-[Npx] class.
 */
export function Icon({ name, className }: { name: string; className?: string }) {
  const Lucide = lucideMap[name]
  if (Lucide) {
    return (
      <Lucide
        aria-hidden="true"
        strokeWidth={1.75}
        className={cn('inline-block shrink-0 w-[1em] h-[1em] align-middle', className)}
      />
    )
  }
  return (
    <span className={cn('material-symbols-outlined', className)} aria-hidden="true">
      {name}
    </span>
  )
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl', className)}>
      {children}
    </div>
  )
}

type Crumb = { label: string; href?: string }

export function PageHero({
  title,
  standfirst,
  eyebrow,
  crumbs,
  children,
}: {
  title: ReactNode
  standfirst?: ReactNode
  eyebrow?: ReactNode
  crumbs?: Crumb[]
  children?: ReactNode
}) {
  return (
    <section
      aria-label="Page title"
      className="bg-black text-on-midnight-navy pt-28 lg:pt-36 pb-section border-b border-white/10"
    >
      <Container className="flex flex-col gap-gutter-md">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-gutter-xs font-label text-label-sm text-on-midnight-navy/70">
              <li>
                <Link href="/" className="hover:text-tangerine-ember">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-gutter-xs">
                  <Icon name="chevron_right" className="text-[16px]" />
                  {c.href ? (
                    <Link href={c.href} className="hover:text-tangerine-ember">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-on-midnight-navy">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && (
          <span className="font-label text-label-sm uppercase tracking-wider text-spm-tangerine">
            {eyebrow}
          </span>
        )}
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-midnight-navy text-balance">
          {title}
        </h1>
        {standfirst && (
          <p className="font-standfirst text-body-md lg:text-standfirst text-on-midnight-navy/90 text-pretty max-w-prose">
            {standfirst}
          </p>
        )}
        {children}
      </Container>
    </section>
  )
}

export function Section({
  id,
  tone = 'white',
  children,
  className,
  label,
}: {
  id?: string
  tone?: 'white' | 'slate'
  children: ReactNode
  className?: string
  label?: string
}) {
  return (
    <section
      id={id}
      aria-label={label}
      className={cn(
        tone === 'white' ? 'bg-surface' : 'bg-porcelain-slate',
        'py-section border-b border-border-subtle',
        className,
      )}
    >
      <Container className="flex flex-col gap-gutter-xl">{children}</Container>
    </section>
  )
}

export function SectionHeading({
  title,
  intro,
  action,
}: {
  title: ReactNode
  intro?: ReactNode
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-sm max-w-prose">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">
          {title}
        </h2>
        {intro && (
          <p className="font-standfirst text-body-md lg:text-standfirst text-text-primary text-pretty">
            {intro}
          </p>
        )}
      </div>
      {action}
    </div>
  )
}

export function ArrowLink({
  href,
  children,
  className,
  back = false,
}: {
  href: string
  children: ReactNode
  className?: string
  /** Arrow before the label, pointing left (e.g. "Back to …" links). */
  back?: boolean
}) {
  const arrow = (
    <Icon
      name={back ? 'arrow_back' : 'arrow_forward'}
      className={cn(
        'text-[18px] transition-transform duration-200',
        back ? 'group-hover/arrow:-translate-x-1' : 'group-hover/arrow:translate-x-1',
      )}
    />
  )
  return (
    <Link
      href={href}
      className={cn(
        'group/arrow inline-flex items-center gap-gutter-xs min-h-11 shrink-0 font-label text-label-md text-deep-navy hover:text-spm-tangerine transition-[color,transform] duration-200 active:scale-95',
        className,
      )}
    >
      {back && arrow}
      <span>{children}</span>
      {!back && arrow}
    </Link>
  )
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className,
}: {
  href: string
  children: ReactNode
  variant?: 'primary' | 'light' | 'navy'
  className?: string
}) {
  const styles = {
    primary: 'bg-spm-tangerine text-on-primary hover:bg-tangerine-ember text-label-lg',
    light:
      'bg-surface text-midnight-navy hover:bg-tangerine-glow hover:text-spm-tangerine text-label-md',
    navy: 'bg-midnight-navy text-on-secondary hover:bg-mid-navy text-label-md',
  }[variant]
  return (
    <Link
      href={href}
      className={cn(
        'group/btn inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-xl py-gutter-sm rounded-sm font-label transition-[color,background-color,transform,scale] duration-200 hover:scale-[1.03] active:scale-95',
        styles,
        className,
      )}
    >
      {children}
    </Link>
  )
}

/** Dashed box used wherever SPM still has to supply content. */
export function Placeholder({
  children,
  className,
  icon,
  tall,
}: {
  children: ReactNode
  className?: string
  icon?: string
  tall?: boolean
}) {
  return (
    <div
      className={cn(
        'bg-placeholder-bg border border-dashed border-placeholder-border rounded-sm p-gutter-lg flex flex-col items-center justify-center text-center gap-gutter-xs',
        tall && 'min-h-55',
        className,
      )}
    >
      {icon && <Icon name={icon} className="text-[36px] text-text-secondary" />}
      <span className="font-mono text-mono-md text-text-secondary">{children}</span>
    </div>
  )
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'self-start px-gutter-sm py-0.5 rounded-sm font-label text-label-sm',
        className ?? 'bg-porcelain-slate text-deep-navy',
      )}
    >
      {children}
    </span>
  )
}

export function CardLink({
  href,
  icon,
  iconClass,
  title,
  body,
  hover = 'tint',
}: {
  href: string
  icon?: string
  iconClass?: string
  title: string
  body?: ReactNode
  /** 'tint': tangerine-tinted hover (default). 'dark': black card with white text on hover. */
  hover?: 'tint' | 'dark'
}) {
  const dark = hover === 'dark'
  return (
    <Link
      href={href}
      className={cn(
        'group bg-surface border border-border-subtle rounded p-gutter-lg flex flex-col justify-between gap-gutter-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:scale-[0.98]',
        dark ? 'hover:bg-black hover:border-black' : 'hover:border-spm-tangerine hover:bg-tangerine-glow',
      )}
    >
      <div className="flex flex-col gap-gutter-sm">
        {icon && (
          <span
            className={cn(
              'w-10 h-10 rounded-sm inline-flex items-center justify-center',
              iconClass ?? 'bg-tangerine-glow text-spm-tangerine',
              'transition-all duration-300 group-hover:scale-110 group-hover:bg-spm-tangerine! group-hover:text-white!',
            )}
          >
            <Icon name={icon} className="text-[22px]" />
          </span>
        )}
        <h3
          className={cn(
            'font-label text-label-md text-deep-navy transition-colors',
            dark ? 'group-hover:text-white' : 'group-hover:text-spm-tangerine',
          )}
        >
          {title}
        </h3>
        {body && (
          <p
            className={cn(
              'font-body text-body-sm text-text-secondary transition-colors',
              dark && 'group-hover:text-white',
            )}
          >
            {body}
          </p>
        )}
      </div>
      <Icon
        name="arrow_forward"
        className={cn(
          'text-[18px] text-text-secondary self-end transition-transform duration-300 group-hover:translate-x-1.5',
          dark ? 'group-hover:text-white' : 'group-hover:text-spm-tangerine',
        )}
      />
    </Link>
  )
}

export function CtaBand({
  title = 'Have a research, policy or development challenge?',
  body = "Let us explore how evidence, analysis and practical expertise can help. Contact SPM Professionals to discuss your organisation's needs.",
  showContacts = false,
  contacts,
}: {
  title?: string
  body?: string
  showContacts?: boolean
  contacts?: { label: string; value: string }[]
}) {
  return (
    <section aria-label="Contact call to action" className="bg-porcelain-slate py-section">
      <div className="max-w-260 mx-auto px-gutter-md lg:px-gutter-xl">
        <div className="bg-midnight-navy text-on-midnight-navy rounded-lg p-gutter-xl lg:p-12 flex flex-col gap-gutter-lg shadow-lg">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-midnight-navy max-w-xl text-balance">
            {title}
          </h2>
          <p className="font-body text-body-md lg:text-body-lg text-on-midnight-navy/85 max-w-prose text-pretty">
            {body}
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-gutter-md pt-gutter-xs">
            <ButtonLink href="/contact" className="uppercase tracking-wider text-label-md!">
              <span>Start a Conversation</span>
              <Icon
                name="arrow_forward"
                className="text-[18px] transition-transform duration-200 group-hover/btn:translate-x-1"
              />
            </ButtonLink>
          </div>
          {/* {showContacts && contacts && (
            <div className="pt-gutter-lg mt-gutter-xs border-t border-on-midnight-navy/15 grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              {contacts.map((c) => (
                <div key={c.label} className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase tracking-wider text-on-midnight-navy/60">
                    {c.label}
                  </span>
                  <span className="font-mono text-body-sm text-on-midnight-navy">{c.value}</span>
                </div>
              ))}
            </div>
          )} */}
        </div>
      </div>
    </section>
  )
}

export function EmptyState({ title, body, className }: { title: string; body: ReactNode; className?: string }) {
  return (
    <div className={cn('bg-soft-tint border border-dashed border-placeholder-border rounded-md p-gutter-xl flex flex-col items-center text-center gap-gutter-sm', className)}>
      <Icon name="hourglass_empty" className="text-[32px] text-text-secondary" />
      <h3 className="font-title text-title-lg text-deep-navy">{title}</h3>
      <p className="font-body text-body-md text-text-secondary max-w-prose">{body}</p>
    </div>
  )
}
