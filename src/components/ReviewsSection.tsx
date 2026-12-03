import { ExternalLink, Star } from "lucide-react";
import { clientConfig } from "../data/clientConfig";
import { Reveal } from "./Reveal";

export function ReviewsSection() {
  const filledSummaryStars = Math.round(clientConfig.googleRatingValue);

  return (
    <section
      id="resenas"
      className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                Opiniones reales
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-slate-900">
                Lo que opinan nuestros clientes en Google
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                La confianza se demuestra coche a coche, con explicaciones claras y reparaciones bien hechas.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shrink-0">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-display font-bold text-2xl text-slate-900 tabular-nums">
                    {clientConfig.googleRating} / 5
                  </span>
                  <span
                    className="inline-flex items-center gap-0.5"
                    aria-label={`Valoración media de ${clientConfig.googleRating} sobre 5 en Google`}
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`w-4 h-4 ${
                          idx < filledSummaryStars
                            ? "fill-amber-500 text-amber-500"
                            : "text-slate-300"
                        }`}
                      />
                    ))}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mt-0.5 tabular-nums">
                  {clientConfig.reviewCount} reseñas en Google Maps
                </p>
              </div>

              <a
                href={clientConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-900 font-semibold text-sm px-4 min-h-[44px] transition-colors duration-200"
              >
                <span>Ver reseñas</span>
                <ExternalLink className="w-4 h-4 text-slate-600" />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {clientConfig.reviews.map((review, idx) => (
            <Reveal key={review.author} delayMs={idx * 60}>
              <article className="h-full bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-6 flex flex-col justify-between transition-colors duration-200">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        aria-hidden="true"
                        className="w-10 h-10 rounded-full bg-[#090D16] text-amber-400 font-display font-bold text-sm flex items-center justify-center shrink-0"
                      >
                        {review.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900 truncate">
                          {review.author}
                        </p>
                        <p className="text-xs text-slate-500">{review.dateLabel}</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-medium text-slate-600 bg-slate-100 border border-slate-200 rounded-full px-2.5 py-1 shrink-0">
                      Reseña de Google
                    </span>
                  </div>

                  <div
                    className="mt-4 flex items-center gap-0.5"
                    aria-label={`Valoración de ${review.rating} sobre 5`}
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className={`w-4 h-4 ${
                          starIdx < review.rating
                            ? "fill-amber-500 text-amber-500"
                            : "text-slate-300"
                        }`}
                      />
                    ))}
                  </div>

                  <p className="mt-3 text-base text-slate-700 leading-relaxed">
                    “{review.text}”
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
