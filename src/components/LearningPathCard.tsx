import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, BookOpen, TerminalSquare, Building2 } from "lucide-react";

const ICON_MAP = {
  learning: BookOpen,
  labs: TerminalSquare,
  corporate: Building2,
};

interface LearningPathCardProps {
  title: string;
  image: string;
  imageAlt: string;
  description: string;
  features: string[];
  buttonLabel: string;
  href: string;
  iconType: "learning" | "labs" | "corporate";
}

export default function LearningPathCard({
  title,
  image,
  imageAlt,
  description,
  features,
  buttonLabel,
  href,
  iconType,
}: LearningPathCardProps) {
  const Icon = ICON_MAP[iconType];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-[#DFE6EF] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#005BFF]/35 hover:shadow-xl hover:shadow-[#0B1B30]/8">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#071829]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#005BFF]/20 bg-[#EBF2FF] text-[#005BFF]">
            <Icon className="h-5 w-5" strokeWidth={1.8} />
          </span>
          <h3 className="text-[21px] font-bold leading-[1.25] text-[#0B1B30]">
            {title}
          </h3>
        </div>

        <p className="mt-4 text-[15.5px] leading-[1.6] text-[#526174]">
          {description}
        </p>

        <ul className="mt-5 space-y-2.5">
          {features.map((feat) => (
            <li
              key={feat}
              className="flex items-center gap-2.5 text-[14.5px] font-medium text-[#0B1B30]"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#005BFF]/10 text-[#005BFF]">
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <Link
            href={href}
            className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-[6px] border border-[#005BFF] bg-white px-5 text-[14.5px] font-semibold text-[#005BFF] transition-all duration-200 group-hover:bg-[#005BFF] group-hover:text-white"
          >
            <span>{buttonLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}

