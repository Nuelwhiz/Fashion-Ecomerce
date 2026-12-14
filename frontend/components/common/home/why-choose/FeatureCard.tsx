import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export default function FeatureCard({
  title,
  description,
  icon: Icon,
}: FeatureCardProps) {
  return (
    <article className="h-full bg-brand-ivory px-6 py-7 sm:px-7">
      <Icon
        aria-hidden="true"
        className="h-6 w-6 text-[#8a6b42]"
        strokeWidth={1.5}
      />
      <h3 className="mt-8 font-display text-2xl text-brand-charcoal">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-[#655d53]">{description}</p>
    </article>
  );
}
