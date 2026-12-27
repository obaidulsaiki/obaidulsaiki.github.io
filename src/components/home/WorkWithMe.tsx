import Link from 'next/link';
import CvLink from '@/components/ui/CvLink';

export default function WorkWithMe() {
  return (
    <section className="wrap grid gap-3 sm:gap-4 md:grid-cols-2" aria-label="Work with me">
      <div className="rise rounded-3xl bg-accent-soft p-7 sm:p-12">
        <h2 className="title-lg max-w-[14ch]">For research groups</h2>
        <p className="mt-4 max-w-[46ch] text-lg">
          I am open to research positions, joint papers and new datasets. I can take a project from data and model
          design through ablations to a written manuscript.
        </p>
        <Link href="/contact/?for=research" className="btn mt-7 bg-ink-primary text-canvas hover:bg-deep-raised">
          Discuss research
        </Link>
      </div>
      <div className="rise rounded-3xl bg-surf p-7 sm:p-12">
        <h2 className="title-lg max-w-[14ch]">For hiring teams</h2>
        <p className="mt-4 max-w-[46ch] text-lg">
          I am available for full-time, founding or contract roles in computer vision, deep learning and full-stack
          AI. I can train the model and ship the product around it.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/contact/?for=hiring" className="btn bg-ink-primary text-canvas hover:bg-deep-raised">
            Discuss a role
          </Link>
          <CvLink className="btn btn-outline" />
        </div>
      </div>
    </section>
  );
}
