import { ArrowDown, Code, Github, Linkedin, Mail } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolio.js';

const SOCIALS = [
    { label: 'GitHub', href: PROFILE.links.github, Icon: Github },
    { label: 'LinkedIn', href: PROFILE.links.linkedin, Icon: Linkedin },
    { label: 'LeetCode', href: PROFILE.links.leetcode, Icon: Code },
    { label: 'Email', href: `mailto:${PROFILE.email}`, Icon: Mail },
];

export function Hero() {
    return (
        <section id="top" className="mx-auto max-w-[var(--container-max)] px-6 pt-14 pb-16 sm:pt-20 sm:pb-24">
            <div className="mb-10 flex items-center justify-between gap-4 sm:mb-16">
                <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                    {PROFILE.eyebrow}
                </p>
                <p className="font-mono-tech hidden text-xs uppercase tracking-wider text-[var(--ink-muted)] sm:block">
                    {PROFILE.role}
                </p>
            </div>

            <h1 className="font-display text-[clamp(2.75rem,9.5vw,7rem)] font-normal leading-[0.92] tracking-[-0.02em]">
                <span className="block">{PROFILE.headlineLead}</span>
                <span className="block text-[var(--ink-muted)] lg:pl-[14%]">{PROFILE.headlineTail}</span>
            </h1>

            <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12">
                <div className="lg:col-span-5">
                    <div className="flex flex-wrap items-center gap-3">
                        <a
                            href="#systems"
                            className="inline-flex h-11 items-center gap-2 bg-[var(--ink)] px-5 text-sm font-semibold text-[var(--paper)] transition-colors duration-150 hover:bg-[var(--acc-ink)]"
                        >
                            Inspect the systems
                            <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
                        </a>
                        <ul className="flex items-center gap-2">
                            {SOCIALS.map(({ label, href, Icon }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        aria-label={label}
                                        title={label}
                                        {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                        className="inline-flex h-11 w-11 items-center justify-center border border-[var(--line)] transition-colors duration-150 hover:border-[var(--ink)] hover:text-[var(--acc-ink)]"
                                    >
                                        <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="lg:col-span-6 lg:col-start-7">
                    <div className="border-l border-[var(--acc)] pl-5">
                        <p className="max-w-xl text-base leading-relaxed text-[var(--ink-2)] sm:text-[17px]">
                            {PROFILE.summary}
                        </p>
                        <p className="font-mono-tech mt-5 flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                            <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-[var(--acc)]" />
                            {PROFILE.location}
                        </p>
                    </div>
                </div>
            </div>

            <dl className="mt-16 grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] sm:mt-24 sm:grid-cols-3">
                {HERO_METRICS.map((m) => (
                    <div key={m.label} className="bg-[var(--bg)] px-5 py-6">
                        <dt className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                            {m.label}
                        </dt>
                        <dd className="font-display mt-3 text-5xl leading-none tabular-nums sm:text-6xl">{m.value}</dd>
                        <dd className="mt-3 text-sm text-[var(--ink-2)]">{m.detail}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}