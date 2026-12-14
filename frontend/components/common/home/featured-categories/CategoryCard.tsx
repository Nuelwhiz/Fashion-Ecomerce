import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface Props {
  title: string;
  description: string;
  image: string;
  href: string;
  action: string;
}

export default function CategoryCard({
  title,
  description,
  image,
  href,
  action,
}: Props) {
  return (
    <article className="group relative min-h-[25rem] overflow-hidden bg-brand-charcoal sm:min-h-[30rem]">
      <Image
        src={image}
        alt=""
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.04]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/5"
      />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
        <p className="text-xs uppercase tracking-[0.2em] text-white/75">
          EMIFEX edit
        </p>
        <h3 className="mt-2 font-display text-3xl sm:text-4xl">{title}</h3>
        <p className="mt-2 max-w-sm text-sm leading-6 text-white/80">
          {description}
        </p>
        <Link
          href={href}
          className="mt-5 inline-flex min-h-11 items-center gap-3 border-b border-brand-champagne pb-1 text-sm font-medium text-white transition-colors hover:text-brand-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-champagne"
        >
          {action}
          <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </article>
  );
}
