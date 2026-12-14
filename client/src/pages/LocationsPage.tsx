import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowUpRight, FolderOpen, MapPin } from "lucide-react";
import { cityGroups, getCityGroup, totalCitiesCount } from "../data/citySubdomains";
import NotFound from "./NotFound";

export default function LocationsPage({ groupSlug }: { groupSlug?: string }) {
  const activeGroup = groupSlug ? getCityGroup(groupSlug) : undefined;

  useEffect(() => {
    if (groupSlug && activeGroup) {
      document.title = `${activeGroup.title} | Service Locations | Sactown Mold Inspections`;
    } else {
      document.title = "Service Locations Directory | Sactown Mold Inspections";
    }
  }, [groupSlug, activeGroup]);

  if (groupSlug && !activeGroup) {
    return <NotFound />;
  }

  if (activeGroup) {
    return (
      <section className="py-14 md:py-20">
        <div className="container">
          <Link
            href="/locations"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#627269] transition hover:text-[#d9683e]"
          >
            <ArrowLeft size={14} /> All location groups
          </Link>

          <div className="mt-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#19352d]/15 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#365344]">
              <MapPin size={13} className="text-[#d9683e]" /> {activeGroup.cities.length} cities
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#19352d] md:text-5xl">
              {activeGroup.title}
            </h1>
            <p className="mt-4 text-base leading-7 text-[#4c5c53]">
              Select a city below to open its dedicated mold inspection service page.
            </p>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {activeGroup.cities.map((city) => (
              <a
                key={city.url}
                href={city.url}
                className="group flex items-center justify-between rounded-2xl border border-[#19352d]/10 bg-white px-5 py-4 transition hover:border-[#d9683e]/40 hover:shadow-[0_12px_30px_rgba(25,53,45,0.08)]"
              >
                <div>
                  <div className="font-semibold text-[#19352d] transition group-hover:text-[#d9683e]">
                    {city.name}
                  </div>
                  <div className="text-xs text-[#6d7d72]">{city.state}</div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-[#6d7d72] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d9683e]"
                />
              </a>
            ))}
          </div>

          <div className="mt-14 border-t border-[#19352d]/10 pt-8">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#6d7d72]">
              Browse other city groups
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {cityGroups.map((group) => (
                <Link
                  key={group.slug}
                  href={`/locations/${group.slug}`}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    group.slug === activeGroup.slug
                      ? "bg-[#19352d] text-[#f6f5f0]"
                      : "border border-[#19352d]/15 bg-white text-[#365344] hover:border-[#d9683e]/40 hover:text-[#d9683e]"
                  }`}
                >
                  {group.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-14 md:py-20">
      <div className="container">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#19352d]/15 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#365344]">
            <FolderOpen size={13} className="text-[#d9683e]" /> {cityGroups.length} regional folders · {totalCitiesCount} cities
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#19352d] md:text-5xl">
            Service Locations Directory
          </h1>
          <p className="mt-4 text-base leading-7 text-[#4c5c53]">
            Browse our service areas organized alphabetically by city name. Choose a folder below to view the cities in that range.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cityGroups.map((group) => (
            <Link
              key={group.slug}
              href={`/locations/${group.slug}`}
              className="group flex items-center justify-between rounded-2xl border border-[#19352d]/10 bg-white p-6 transition hover:border-[#d9683e]/40 hover:shadow-[0_14px_34px_rgba(25,53,45,0.08)]"
            >
              <div>
                <div className="font-display text-xl font-bold text-[#19352d] transition group-hover:text-[#d9683e]">
                  {group.title}
                </div>
                <div className="mt-1 text-xs font-medium text-[#6d7d72]">
                  /locations/{group.slug} · {group.cities.length} cities
                </div>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f6f5f0] text-[#19352d] transition group-hover:bg-[#d9683e] group-hover:text-white">
                <ArrowUpRight size={17} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
