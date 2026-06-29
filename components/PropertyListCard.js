import Link from "next/link";
import Image from "next/image";

export default function PropertyListCard({ property }) {
  const contactLabel =
    property.postedByRole === "Owner"
      ? "Contact Owner"
      : property.postedByRole === "Dealer"
        ? "Contact Dealer"
        : "Contact Seller";

  return (
    <article className="card-white overflow-hidden flex flex-col md:flex-row">
      <Link href={`/properties/${property.id}`} className="relative md:w-72 lg:w-80 flex-shrink-0">
        <div className="relative h-52 md:h-full md:min-h-[220px]">
          <Image
            src={property.image}
            alt={property.title}
            width={600}
            height={400}
            className="w-full h-full object-cover"
          />
          {property.tag === "Featured" && (
            <span className="badge-featured absolute top-3 left-3">Featured</span>
          )}
          <button
            type="button"
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-gray-500"
            aria-label="Favorite"
          >
            ♡
          </button>
        </div>
      </Link>

      <div className="flex-1 p-5 flex flex-col">
        <Link href={`/properties/${property.id}`}>
          <h3 className="font-semibold text-[var(--purple)] text-base mb-2 leading-snug hover:underline">
            {property.title}
          </h3>
        </Link>

        <div className="flex flex-wrap gap-2 mb-3">
          <span className="badge-tag">{property.badge}</span>
          <span className="badge-tag">{property.location}</span>
        </div>

        <p className="text-2xl font-bold text-[var(--text-dark)] mb-3">
          {property.priceDisplay}
          {property.priceUnit === "Monthly" && (
            <span className="text-sm font-normal text-[var(--text-muted)]"> Monthly</span>
          )}
        </p>

        <div className="grid grid-cols-3 gap-3 mb-4 text-sm">
          <div>
            <p className="text-[var(--text-muted)] text-xs">Area</p>
            <p className="font-medium">{property.areaDisplay}</p>
          </div>
          {property.bhk && (
            <div>
              <p className="text-[var(--text-muted)] text-xs">BHK</p>
              <p className="font-medium">{property.bhk}</p>
            </div>
          )}
          <div>
            <p className="text-[var(--text-muted)] text-xs">Facing</p>
            <p className="font-medium">{property.facing}</p>
          </div>
        </div>

        <p className="text-sm text-[var(--text-muted)] line-clamp-2 mb-4 flex-1">
          {property.description}
        </p>

        <div className="flex items-center justify-between gap-4 pt-3 border-t border-[var(--border)]">
          <div className="text-xs text-[var(--text-muted)]">
            <span>Posted by: {property.postedBy}</span>
            <span className="mx-2">·</span>
            <span>Posted on: {property.postedOn}</span>
          </div>
          <Link href={`/properties/${property.id}`} className="btn-yellow text-sm py-2.5 px-6 flex-shrink-0">
            {contactLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
