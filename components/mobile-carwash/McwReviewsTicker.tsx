import Image from "next/image";
import { cn } from "@/lib/utils";
import type { McwReviewItem } from "@/lib/mobile-carwash/home-copy";

const cardClass =
  "rounded-2xl border border-white/10 bg-zinc-900/40 p-5 backdrop-blur-sm shrink-0 w-[min(85vw,20rem)] sm:w-[22rem]";

function ReviewCard({ review }: { review: McwReviewItem }) {
  return (
    <blockquote className={cardClass}>
      {/* items-start : évite que la colonne avatar s’étire avec le bloc nom (cercle déformé) */}
      <div className="flex items-start gap-3">
        <div className="shrink-0 self-start rounded-full bg-gradient-to-br from-[#466ea9] via-[#5c7eb5] to-[#85c28b] p-[2.5px] shadow-[0_0_14px_rgba(70,110,169,0.35)]">
          <div className="relative aspect-square size-12 overflow-hidden rounded-full bg-zinc-900">
            <Image
              src={review.imageSrc}
              alt={review.imageAlt}
              fill
              className="object-cover"
              sizes="48px"
              unoptimized={review.imageSrc.endsWith(".svg")}
            />
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-semibold leading-snug text-white">
                {review.name}
              </p>
              <p className="mt-0.5 text-xs leading-snug text-zinc-500">
                {review.context}
              </p>
            </div>
            <span
              className="shrink-0 text-amber-400"
              aria-label="5 sur 5 étoiles"
            >
              ★★★★★
            </span>
          </div>
        </div>
      </div>
      <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-zinc-300 not-italic">
        {review.quote}
      </p>
    </blockquote>
  );
}

type Props = {
  reviews: McwReviewItem[];
  className?: string;
};

/**
 * Bandeau avis : cartes avec photo + nom + contexte, défilement horizontal + fondu sur les côtés.
 * Grille statique si prefers-reduced-motion.
 */
export function McwReviewsTicker({ reviews, className }: Props) {
  return (
    <>
      <div
        className={cn(
          "hidden gap-6 motion-reduce:grid sm:grid-cols-2",
          className,
        )}
      >
        {reviews.map((review, i) => (
          <ReviewCard key={`static-${i}`} review={review} />
        ))}
      </div>

      <div
        className={cn(
          "motion-reduce:hidden relative overflow-hidden py-2 sm:py-3",
          className,
        )}
      >
        <div className="mcw-reviews-fade-x overflow-hidden py-1">
          {/* Deux bandeaux identiques sans gap entre eux : translate -50% = une boucle parfaite */}
          <div className="mcw-reviews-ticker flex w-max">
            <div className="flex gap-6 pr-6">
              {reviews.map((review, i) => (
                <ReviewCard key={`a-${i}`} review={review} />
              ))}
            </div>
            <div className="flex gap-6 pr-6" aria-hidden>
              {reviews.map((review, i) => (
                <ReviewCard key={`b-${i}`} review={review} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
