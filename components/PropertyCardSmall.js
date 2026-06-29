import Link from "next/link";
import Image from "next/image";

export default function PropertyCardSmall({ property }) {
  return (
    <Link
      href={`/properties/${property.id}`}
      className="card-white flex-shrink-0 w-[220px] sm:w-[240px] overflow-hidden group"
    >
      <div className="relative h-36 overflow-hidden">
        <Image
          src={property.image}
          alt={property.shortTitle}
          width={400}
          height={300}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {property.tag === "Featured" && (
          <span className="badge-featured absolute top-2 left-2">Featured</span>
        )}
      </div>
      <div className="p-3">
        <p className="font-bold text-[var(--purple)] text-sm mb-1">{property.priceDisplay}</p>
        <p className="text-xs text-[var(--text-muted)] mb-1">{property.badge}</p>
        <p className="text-xs text-[var(--text-dark)] font-medium truncate">{property.location}</p>
      </div>
    </Link>
  );
}
