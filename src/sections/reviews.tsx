import { photos, reviews } from "@/content/site"

const gallery = [photos.cutting, photos.miter, photos.drywall] as const

export const Reviews = () => (
  <section id="reviews" className="bg-gypsum py-20 sm:py-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
        <h2 className="max-w-[16ch] text-[clamp(2.25rem,4.6vw,3.75rem)] text-ink">What people say after the paint goes on</h2>
        <p className="max-w-[52ch] text-lg">
          Ask for references and we'll give you the phone numbers of our last three customers. Call them before you
          sign anything.
        </p>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-3">
        {reviews.map(({ quote, name, context, placeholder }) => (
          <figure key={quote} className="flex flex-col border-t-2 border-ink pt-6">
            {placeholder && (
              <p className="mb-3 w-fit rounded-sm bg-fir/15 px-2 py-0.5 text-xs font-semibold text-fir">
                Sample review, replace before launch
              </p>
            )}
            <blockquote className="text-xl leading-snug text-ink">
              <p>“{quote}”</p>
            </blockquote>
            <figcaption className="mt-5 text-sm">
              <span className="font-semibold text-ink">{name}</span>
              <br />
              {context}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-20 grid grid-cols-2 gap-3 md:grid-cols-[2fr_1fr_1fr]">
        {gallery.map((photo, index) => (
          <img
            key={photo.src}
            src={index === 0 ? photo.src : photo.srcSm}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
            className={`h-full w-full rounded-sm object-cover ${index === 0 ? "col-span-2 aspect-[16/9] md:col-span-1 md:aspect-auto" : "aspect-[4/5]"}`}
          />
        ))}
      </div>
    </div>
  </section>
)
