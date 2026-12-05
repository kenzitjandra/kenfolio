import Image from 'next/image';
import { publications, STATUS_LABEL, type Publication } from '@/data/publications';

const NUMBER_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];

function countLabel() {
  const count = publications.length;
  const word = NUMBER_WORDS[count] ?? String(count);
  return `${word} ${count === 1 ? 'paper' : 'papers'} in,`;
}

export default function Publication() {
  return (
    <section className="relative bg-transparent px-5 py-20 text-[#212844] md:min-h-[118vh] md:px-[2vw] md:py-[5.6vh]">
      {/* Desktop Publication Layout */}
      <div className="relative hidden min-h-[106vh] flex-col md:flex">
        {/* Top title */}
        <div className="flex items-end">
          <h2 className="font-heading text-[clamp(4rem,6vw,8rem)] uppercase leading-none text-[#212844]">
            Publication
          </h2>

          <p className="mb-[0.2vw] ml-[18vw] max-w-[26rem] font-body text-[clamp(1rem,1.35vw,1.6rem)] font-black uppercase leading-tight text-[#212844]">
            {countLabel()}
            <br />
            more curiosity loading
          </p>
        </div>

        {/* Publications */}
        <div className="mt-[8vh] flex flex-col gap-[6vh]">
          {publications.map((pub) => (
            <div key={pub.title} className="flex w-full items-center gap-[2vw]">
              <PublicationCover pub={pub} sizes="26vw" className="h-[28vh] w-[26vw] shrink-0" />

              <div className="max-w-[70vw]">
                <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <p className="font-body text-[clamp(1.05rem,1.4vw,1.75rem)] font-black leading-tight text-[#8B8B8B]">
                    {pub.venue}
                  </p>
                  <StatusBadge pub={pub} />
                </div>

                <h3 className="max-w-[68vw] font-heading text-[clamp(1.5rem,1.85vw,2.35rem)] uppercase leading-none text-[#212844]">
                  {pub.title}
                </h3>

                <p className="mt-2 font-body text-[clamp(0.8rem,0.9vw,1rem)] font-black uppercase tracking-[0.12em] text-[#8B8B8B]">
                  {pub.role}
                </p>

                <p className="mt-4 max-w-[64vw] text-justify font-body text-[clamp(0.9rem,1vw,1.15rem)] font-semibold leading-snug text-[#212844]">
                  {pub.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="mt-auto pt-[8vh] text-center font-body text-[clamp(1rem,1.35vw,1.6rem)] font-black uppercase text-[#8B8B8B]">
          Hopefully more to come :D
        </p>
      </div>

      {/* Mobile Publication Layout */}
      <div className="flex flex-col md:hidden">
        <div className="border-t border-[#EF8A76]/70 pt-6">
          <p className="font-body text-[13px] font-black uppercase tracking-[0.18em] text-[#8B8B8B]">
            Published Research
          </p>

          <h2 className="mt-3 font-heading text-[58px] uppercase leading-[0.9] text-[#212844]">
            Publication
          </h2>

          <p className="mt-4 max-w-[18rem] font-body text-[18px] font-black uppercase leading-tight text-[#212844]">
            {countLabel()}
            <br />
            more curiosity loading
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-14">
          {publications.map((pub) => (
            <article key={pub.title}>
              <PublicationCover
                pub={pub}
                sizes="100vw"
                className="aspect-[4/3] w-full rounded-md"
              />

              <div className="mt-8">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-body text-[14px] font-black leading-snug text-[#8B8B8B]">
                    {pub.venue}
                  </p>
                  <StatusBadge pub={pub} />
                </div>

                <h3 className="mt-3 font-heading text-[30px] uppercase leading-[0.95] text-[#212844]">
                  {pub.title}
                </h3>

                <p className="mt-2 font-body text-[12px] font-black uppercase tracking-[0.12em] text-[#8B8B8B]">
                  {pub.role}
                </p>

                <p className="mt-5 text-justify font-body text-[15px] font-semibold leading-[1.65] text-[#212844]">
                  {pub.description}
                </p>

                {pub.url && (
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex border border-[#EF8A76] px-4 py-3 font-body text-[12px] font-black uppercase tracking-[0.12em] text-[#212844] transition-colors duration-300 hover:bg-[#EF8A76]"
                  >
                    View Publication
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-16 text-center font-body text-[18px] font-black uppercase text-[#8B8B8B]">
          Hopefully more to come :D
        </p>
      </div>
    </section>
  );
}

/* ================= Pieces ================= */

function StatusBadge({ pub }: { pub: Publication }) {
  const published = pub.status === 'published';

  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2 py-0.5 font-body text-[11px] font-black uppercase tracking-[0.12em] md:text-[clamp(0.65rem,0.75vw,0.85rem)] ${
        published
          ? 'border-[#212844]/25 text-[#212844]/60'
          : 'border-[#EF8A76] bg-[#EF8A76]/15 text-[#B8553F]'
      }`}
    >
      {STATUS_LABEL[pub.status]}
    </span>
  );
}

/** Image (or placeholder) + "not yet published" label. Clickable only when there's a url. */
function PublicationCover({
  pub,
  sizes,
  className,
}: {
  pub: Publication;
  sizes: string;
  className: string;
}) {
  const content = (
    <>
      {pub.image ? (
        <Image
          src={pub.image}
          alt={`${pub.shortVenue} publication preview`}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#212844] text-center">
          <div className="absolute inset-2 border border-dashed border-[#EF8A76]/40 md:inset-[0.6vw]" />
          <span className="relative font-heading text-[clamp(2.5rem,3vw,4rem)] uppercase leading-none text-[#F0E8D5]">
            {pub.shortVenue}
          </span>
          <span className="relative font-body text-[11px] font-black uppercase tracking-[0.18em] text-[#F0E8D5]/50 md:text-[clamp(0.6rem,0.75vw,0.85rem)]">
            Paper preview coming soon
          </span>
        </div>
      )}

      {pub.status !== 'published' && (
        <span className="absolute left-3 top-3 z-10 rounded-sm bg-[#EF8A76] px-2.5 py-1 font-body text-[10px] font-black uppercase tracking-[0.14em] text-[#212844] md:left-[0.8vw] md:top-[0.8vw] md:text-[clamp(0.6rem,0.7vw,0.8rem)]">
          Presented · Awaiting publication
        </span>
      )}

      {pub.url && (
        <div className="pointer-events-none absolute inset-0 bg-[#212844]/0 transition-colors duration-300 group-hover:bg-[#212844]/10" />
      )}
    </>
  );

  if (pub.url) {
    return (
      <a
        href={pub.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open publication: ${pub.title}`}
        className={`group relative block overflow-hidden bg-[#D9D9D9] ${className}`}
      >
        {content}
      </a>
    );
  }

  return <div className={`relative overflow-hidden ${className}`}>{content}</div>;
}