import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/** Closing link that leads to the next page of the site. */
export default function NextPage({ href, title, text }: { href: string; title: string; text: string }) {
  return (
    <div className="wrap pb-16 pt-4">
      <Link
        href={href}
        className="group flex items-center justify-between gap-6 rounded-3xl bg-white p-7 text-ink-primary shadow-card transition-shadow duration-200 hover:shadow-card-hover sm:p-10"
      >
        <span>
          <span className="mb-1 block font-semibold text-accent-primary">Next Section</span>
          <span className="title-lg block">{title}</span>
          <span className="mt-2 block text-lg text-ink-muted">{text}</span>
        </span>
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent-primary text-white transition-transform duration-200 group-hover:translate-x-1.5 sm:h-16 sm:w-16">
          <ArrowRight className="h-6 w-6" aria-hidden="true" />
        </span>
      </Link>
    </div>
  );
}
