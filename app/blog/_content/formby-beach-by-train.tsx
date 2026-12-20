import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import ClareBio from "../ClareBio";
import AdSlot from "@/components/AdSlot";

// Sources (20 Dec 2026): nationaltrust.org.uk Formby page; merseyrail.org station pages for Formby
// and Freshfield; Merseyrail Northern line timetable (Mondays to Saturdays from 18 May 2026,
// Sundays from 17 May 2026); walking distances measured on OpenStreetMap's walking route planner
// (routing.openstreetmap.de). Full list in docs/posts-2026-12/SOURCES.md.
// Images: the site's own photos (gallery): the Blundell Path sign and the National Trust map board.

export default function PostContent() {
  return (
    <div className="min-h-screen bg-[#F7F9F6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "Formby Beach by Train: Which Station to Use",
            description:
              "Merseyrail stops at two stations for the National Trust's beach and pinewoods at Formby. Which one to use, the walk from each, how often the trains run and what to know before you set off.",
            url: "https://www.formbyguide.co.uk/blog/formby-beach-by-train",
            datePublished: "2026-12-20",
            author: {
              "@type": "Person",
              "@id": "https://www.formbyguide.co.uk/about#clare",
              name: "Clare",
              url: "https://www.formbyguide.co.uk/about",
            },
            publisher: {
              "@type": "Organization",
              "@id": "https://www.churchtownmedia.co.uk/#organization",
              name: "Churchtown Media",
              url: "https://www.churchtownmedia.co.uk",
            },
            image: "https://www.formbyguide.co.uk/formby-beach-sign.jpg",
          }),
        }}
      />

      <nav className="bg-white border-b border-gray-100 py-3">
        <div className="max-w-4xl mx-auto px-4 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-[#2E6B3E]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/blog" className="hover:text-[#2E6B3E]">Blog</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-gray-800">Formby Beach by Train</span>
        </div>
      </nav>

      <article className="max-w-4xl mx-auto px-4 py-10">
        <header className="mb-10">
          <div className="inline-block bg-[#1A5C3A] text-white text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
            Walks
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            Formby Beach by Train: Which Station to Use
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Merseyrail stops at two stations for the National Trust&apos;s beach and pinewoods at Formby. This guide covers which one to use, the walk from each, how often the trains run and what to know before you set off.
          </p>
          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-6">
            <Image
              src="/formby-beach-sign.jpg"
              alt="A red and white National Trust sign for the Blundell Path, Formby, on a wooden post on the beach, with sand dunes behind"
              fill
              className="object-cover"
              style={{ objectPosition: "center 15%" }}
              priority
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>
          <p className="text-sm text-gray-400">By Clare, Formby Guide. December 20, 2026</p>
        </header>

        <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
          <p>
            The National Trust&apos;s beach and pinewoods at Formby are on Merseyrail&apos;s Northern line between Liverpool and Southport. The Trust recommends coming by train, because its two small car parks fill up quickly on sunny days. Parking a car costs £9.00, and entry is free if you arrive on foot or by bike.
          </p>
          <p>
            There are two stations, one for each of the Trust&apos;s entrances. Formby station is the one for the Lifeboat Road car park and the boardwalk to the beach. Freshfield, the next stop towards Southport, is the one for the Victoria Road car park and the woods.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Formby or Freshfield?</h2>
          <p>
            Choose Formby station for the easiest way onto the sand. From the Lifeboat Road car park, a hard path leads to a boardwalk through the dunes, with benches along the way. RNLI lifeguards cover the beach at Lifeboat Road from 10am to 6pm during the spring and summer school holidays.
          </p>
          <p>
            Choose Freshfield if you would rather walk through the pinewoods first. From the Victoria Road car park, the way to the beach is on uneven ground through the woodland and over the dunes.
          </p>
          <div className="bg-[#F0F7F2] border-l-4 border-[#2E6B3E] p-5 rounded-r-lg my-6">
            <p className="font-semibold text-gray-900 mb-1">Clare&apos;s tip:</p>
            <p className="text-gray-700">
              Pick your station before you buy your ticket. If anyone in your group needs a firm path to the sand, go to Formby station and use the Lifeboat Road boardwalk. The Victoria Road route crosses uneven ground in the woods and dunes.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">The Walk From Formby Station</h2>
          <p>
            The National Trust&apos;s directions start up the station stairs. Turn right out of the exit, walk down the pavement over the bridge and carry on along Kirklake Road. The entrance to the site is where the road bends, at a large map sign. If you reach St Luke&apos;s church, you have gone too far.
          </p>
          <p>
            If you would rather not use the stairs, Merseyrail lists lifts at Formby station and rates it A for step-free access.
          </p>
          <p>
            We measured the walk from Formby station to the Lifeboat Road car park on OpenStreetMap&apos;s walking route planner: about 2km, or 25 to 30 minutes, with much of it along Kirklake Road. The boardwalk to the beach starts from the car park.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">The Walk From Freshfield Station</h2>
          <p>
            From Freshfield, the Trust&apos;s directions are short: turn right out of the station and head west along Victoria Road until you reach the entrance. On OpenStreetMap&apos;s walking route planner, it is about 1.3km to the Victoria Road car park entrance, around 18 minutes, nearly all of it on Victoria Road. From the car park, paths lead through the woods and over the dunes to the beach.
          </p>
          <p>
            Merseyrail rates Freshfield A for step-free access too. Both stations are staffed, with a ticket office and toilets.
          </p>
          <figure className="my-6">
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden">
              <Image
                src="/pinewoods-map-sign.webp"
                alt="A National Trust map board at Formby on wooden posts, showing the paths through the dunes and woods, with arrows to Lifeboat Road car park and the beach"
                fill
                className="object-cover"
                style={{ objectPosition: "center 48%" }}
                sizes="(max-width: 768px) 100vw, 896px"
              />
            </div>
            <figcaption className="text-sm text-gray-500 mt-2">A National Trust map board at Formby. Along its bottom edge, the map points the way to Formby and Freshfield railway stations.</figcaption>
          </figure>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Train Times</h2>
          <p>
            Merseyrail&apos;s Northern line timetable has trains every 15 minutes for most of the day from Monday to Saturday, and every 30 minutes on Sundays. Formby is about half an hour from Liverpool Central, and Freshfield is about 15 minutes from Southport. Bank holidays can run to a different timetable, so check Merseyrail&apos;s journey planner before a holiday trip.
          </p>
          <p>
            You can take a bike on Merseyrail for free without booking. The Trust has bike racks at both car parks and lists National Cycle Network route 62 for cyclists. Stagecoach&apos;s X2 bus runs to Formby from Liverpool and Southport, but the Trust says the nearest stop is about a 40-minute walk from the Lifeboat Road entrance.
          </p>
          <p>
            Once you are there, our <Link href="/formby-beach" className="text-[#2E6B3E] font-semibold hover:underline">Formby beach guide</Link> covers the beach itself, and <Link href="/blog/formby-in-winter" className="text-[#2E6B3E] font-semibold hover:underline">Formby in winter</Link> covers a visit between December and February.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Practical: Before You Go</h2>
          <ul className="space-y-3 list-none pl-0">
            {[
              ["Entry", "Free on foot or by bike. Parking a car costs £9.00; National Trust members and Blue Badge holders park free."],
              ["Opening hours", "Car park and toilet hours change with the season. On 20 December 2026 both car parks opened 09:00 to 16:00 and the toilets 09:30 to 16:00. The beach and countryside are open all day."],
              ["Toilets", "At both car parks, with baby changing. The accessible toilet at Victoria Road needs a RADAR key."],
              ["Food", "Ice cream, snacks and drinks come from vans in the car parks in spring and summer only. At other times, bring your own."],
              ["Sand wheelchairs", "The Trust lends five sand wheelchairs for free. Book in advance."],
              ["Stations", "Formby (L37 2JF) for Lifeboat Road. Freshfield for Victoria Road. Both are rated A for step-free access."],
            ].map(([item, detail]) => (
              <li key={item} className="flex gap-3">
                <span className="text-[#2E6B3E] font-bold flex-none">→</span>
                <span><span className="font-semibold text-gray-900">{item}:</span> {detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 pt-8 border-t border-gray-100">
          <p className="text-sm text-gray-500 mb-4">More from Formby Guide:</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/formby-beach"
              className="inline-flex items-center gap-2 bg-[#2E6B3E] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#245730] transition-colors"
            >
              Formby Beach Guide
            </Link>
            <Link
              href="/guides/parking-formby-beach"
              className="inline-flex items-center gap-2 border border-[#2E6B3E] text-[#2E6B3E] px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#F0F7F2] transition-colors"
            >
              Parking at Formby Beach
            </Link>
            <Link
              href="/blog/freshfield-dune-heath"
              className="inline-flex items-center gap-2 border border-[#2E6B3E] text-[#2E6B3E] px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#F0F7F2] transition-colors"
            >
              Freshfield Dune Heath
            </Link>
          </div>
        </div>

        {/* End-of-post sponsor (lib/ad-slots.ts) */}
        <div className="mt-10">
          <AdSlot id="post-formby-beach-by-train" />
        </div>

        <ClareBio />
      </article>
    </div>
  );
}
