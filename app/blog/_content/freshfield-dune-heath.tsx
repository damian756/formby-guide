import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import ClareBio from "../ClareBio";
import AdSlot from "@/components/AdSlot";

// Sources (20 Dec 2026): lancswt.org.uk Freshfield Dune Heath reserve page; Wildlife Trust news
// "Conservation grazing introduced at Freshfield Dune Heath" (4 Sep 2023); merseyrail.org Freshfield
// station page; Merseyrail Northern line timetable; nationaltrust.org.uk Formby page (Victoria Road
// directions). Full list in docs/posts-2026-12/SOURCES.md.
// Image: the site's own photo of the Ainsdale dunes (gallery). It illustrates the post and the
// caption says it is not Freshfield Dune Heath.

export default function PostContent() {
  return (
    <div className="min-h-screen bg-[#F7F9F6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "Freshfield Dune Heath: A Walk on Formby's Rare Coastal Heath",
            description:
              "An 8-hectare Wildlife Trust reserve a short walk from Freshfield station, with gorse, heather, grazing animals and more than 1,000 recorded species. What it is, how to get there and what to look for.",
            url: "https://www.formbyguide.co.uk/blog/freshfield-dune-heath",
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
            image: "https://www.formbyguide.co.uk/ainsdale-dunes-pinewoods-panorama.webp",
          }),
        }}
      />

      <nav className="bg-white border-b border-gray-100 py-3">
        <div className="max-w-4xl mx-auto px-4 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-[#2E6B3E]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/blog" className="hover:text-[#2E6B3E]">Blog</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-gray-800">Freshfield Dune Heath</span>
        </div>
      </nav>

      <article className="max-w-4xl mx-auto px-4 py-10">
        <header className="mb-10">
          <div className="inline-block bg-[#1A5C3A] text-white text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
            Walks
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            Freshfield Dune Heath: A Walk on Formby&apos;s Rare Coastal Heath
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            A small Wildlife Trust reserve a short walk from Freshfield station, with gorse, heather, grazing animals and more than 1,000 recorded species. This guide covers what it is, how to get there and what to look for.
          </p>
          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-2">
            <Image
              src="/ainsdale-dunes-pinewoods-panorama.webp"
              alt="Grassy sand dunes under a blue sky and a low sun, with a sandy path in the foreground and a line of pine woods on the horizon"
              fill
              className="object-cover"
              style={{ objectPosition: "center 70%" }}
              priority
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>
          <p className="text-xs text-gray-400 mb-6">Dunes and pine woods at Ainsdale, further up the Sefton Coast, used to illustrate this post. It is not a photo of Freshfield Dune Heath.</p>
          <p className="text-sm text-gray-400">By Clare, Formby Guide. December 20, 2026</p>
        </header>

        <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
          <p>
            From Freshfield station, the National Trust&apos;s directions send you west along Victoria Road to the pinewoods and the beach. Freshfield Dune Heath is a short walk from the same station, along Montagu Road. It is a nature reserve run by the Wildlife Trust for Lancashire, Manchester and North Merseyside, where coast, heath, grassland and woodland meet.
          </p>
          <p>
            The reserve covers 8 hectares. The Trust says that is 9% of the national total of lowland dune heath, and that Freshfield is the single largest lowland heath site in north-west England. It is a Site of Special Scientific Interest and a Special Area of Conservation.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How the Reserve Came About</h2>
          <p>
            The heath was once Ministry of Defence land for the neighbouring RAF Woodvale air base. The Trust bought it from the Ministry of Defence in 2004 to save the habitat. Today the Trust describes a mix of woodland, scrub and acidic grassland woven through the lowland dune heath.
          </p>
          <p>
            Without management, scrub would crowd out the heathland plants. In 2023 the Trust put up new fencing so that cattle, sheep and goats could graze the heath, and moved part of the path into a stretch of woodland. Each animal does a different job. Cattle break up dense gorse and old heather. Sheep crop the grass close, which lets heather compete. Goats eat tree saplings and gorse.
          </p>
          <p>
            The fencing also keeps a wildlife-only area around the ponds, where common toads, smooth newts and great crested newts breed, and gives potential ground-nesting birds such as skylarks some peace.
          </p>
          <div className="bg-[#F0F7F2] border-l-4 border-[#2E6B3E] p-5 rounded-r-lg my-6">
            <p className="font-semibold text-gray-900 mb-1">Clare&apos;s tip:</p>
            <p className="text-gray-700">
              There are grazing animals on the reserve, so the Trust asks you to keep dogs on a lead under close control. Clip the lead on before the first kissing gate.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">What to Look For</h2>
          <p>
            The Trust names spring and summer as the best time to visit. That is when the gorse turns the heath bright yellow and smells faintly of coconut, and the heather opens its purple flowers among the sand sedge, wavy hair-grass and sheep&apos;s fescue. Look out too for heath grass, heath bedstraw and narrow buckler-fern.
          </p>
          <p>
            More than 1,000 species have been recorded on the reserve, over 500 of them butterflies and moths. The dragonflies include southern hawker, brown hawker, emperor, black-tailed skimmer and ruddy darter, alongside blue-tailed, emerald and common blue damselflies and the banded demoiselle.
          </p>
          <p>
            Common lizards bask in the early morning sun in spring and summer. Rare sand lizards have also been recorded, and the Trust released sand lizards here in 2010 and 2011 to link the populations on the northern and southern parts of the Sefton Coast.
          </p>
          <p>
            In the birch and pine woodland, look for goldcrests and red squirrels. Our <Link href="/red-squirrels-formby" className="text-[#2E6B3E] font-semibold hover:underline">red squirrel guide</Link> covers where else to see them around Formby. Whitethroat and linnet breed on the heath, and blackcap, chiffchaff, willow warbler and woodcock in the woods. A small colony of water voles lives in the Wham Dyke.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Getting There</h2>
          <p>
            There is no parking on the reserve. The Trust suggests parking near Freshfield railway station and walking the short distance along Montagu Road. Freshfield is on Merseyrail&apos;s Northern line between Liverpool and Southport, with trains every 15 minutes for most of the day from Monday to Saturday and every 30 minutes on Sundays. Merseyrail lists 82 car parking spaces at the station.
          </p>
          <p>
            The reserve is reached through kissing gates, so the Trust says it is not accessible for wheelchair users. The paths are good and well trodden, but slightly uneven in places.
          </p>
          <p>
            For a longer walk, the reserve&apos;s paths link to the golf course and then, over the railway crossing, to the Natural England local nature reserve. Or go back to the station and follow Victoria Road west to the National Trust entrance: our <Link href="/blog/formby-pinewoods-walking-guide" className="text-[#2E6B3E] font-semibold hover:underline">pinewoods walking guide</Link> covers the trails there.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Practical: What to Know</h2>
          <ul className="space-y-3 list-none pl-0">
            {[
              ["Where", "Formby, L37 1LB, a short walk from Freshfield station along Montagu Road."],
              ["Size", "8 hectares, with paths that link to longer walks."],
              ["Open", "At all times."],
              ["Parking", "None on the reserve. Park near Freshfield station or come by train."],
              ["Access", "Through kissing gates, so not suitable for wheelchairs. Paths can be uneven."],
              ["Dogs", "On a lead and under close control, because of the grazing animals."],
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
              href="/blog/formby-pinewoods-walking-guide"
              className="inline-flex items-center gap-2 bg-[#2E6B3E] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#245730] transition-colors"
            >
              Pinewoods Walking Guide
            </Link>
            <Link
              href="/red-squirrels-formby"
              className="inline-flex items-center gap-2 border border-[#2E6B3E] text-[#2E6B3E] px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#F0F7F2] transition-colors"
            >
              Red Squirrels
            </Link>
            <Link
              href="/blog/formby-beach-by-train"
              className="inline-flex items-center gap-2 border border-[#2E6B3E] text-[#2E6B3E] px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#F0F7F2] transition-colors"
            >
              Formby Beach by Train
            </Link>
          </div>
        </div>

        {/* End-of-post sponsor (lib/ad-slots.ts) */}
        <div className="mt-10">
          <AdSlot id="post-freshfield-dune-heath" />
        </div>

        <ClareBio />
      </article>
    </div>
  );
}
