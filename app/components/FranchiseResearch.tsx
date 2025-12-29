import type { ReactElement } from "react";

 // Featured card: large rectangle
 function FeaturedCard(): ReactElement {
   return (
     <div
       className="bg-gray-200 rounded flex-1 min-w-55 min-h-55 max-w-125 max-h-87.5 w-full h-[38vw] md:w-125 md:h-87.5"
     />
   );
 }

 // Featured article: left-aligned text
function FeaturedArticle(): ReactElement {
  return (
    <div
      className="flex flex-col justify-start h-full flex-1 min-w-45 max-w-[320px] w-full md:w-[320px] md:ml-8"
      style={{
        minHeight: "180px",
        paddingTop: 0,
      }}
    >
      <div className="font-semibold mb-2 text-lg" style={{ marginTop: 0, fontSize: "1.35rem" }}>
        Torem ipsum dolor sit amet
      </div>
      <div
        className="text-sm text-gray-600 mb-4 featured-article-desc"
        style={{
          maxWidth: "220px",
          lineHeight: "1.5",
          whiteSpace: "normal",
          overflow: "visible",
          textOverflow: "clip",
          display: "block",
        }}
      >
        v Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
      </div>
      <span
        className="text-sm text-black cursor-default readmore-gap"
        style={{
          marginTop: "18px",
          display: "block",
        }}
      >
        Read more on 1851 &gt;
      </span>
      <style>{`
        @media (max-width: 335px) {
          .readmore-gap {
            margin-bottom: 30px !important;
          }
        }
      `}</style>
    </div>
  );
}

// Featured links: box + text, divider, scrollable
function FeaturedLinks(): ReactElement {
  const links = [
    "How to Buy a Franchise: What is an FDD?",
    "How to Buy a Franchise: The Benefits of Joining a...",
    "How to Buy a Franchise: Exploring Item 19 of the FDD",
  ];
  return (
    <div
      className="space-y-0 flex flex-col justify-start h-full pr-2 flex-1 min-w-40 max-w-65 w-full featured-links-container pt-2"
      style={{ minHeight: "220px", maxHeight: "340px" }}
    >
      {links.map((text, idx) => (
        <div key={idx} className="flex items-start mb-0 w-full" style={{ height: "70px" }}>
          <div
            className="bg-gray-200 rounded mr-4 shrink-0 w-20 h-15 min-w-10 min-h-7.5 max-w-25 max-h-15"
          />
          <span
            className="featured-link-text flex-1"
            style={{
              fontSize: "0.92rem",
              whiteSpace: "normal",
              overflow: "visible",
              textOverflow: "clip",
              marginTop: 0,
              paddingTop: 0,
              display: "block",
              wordBreak: "break-word",
              lineHeight: "1.3",
            }}
          >
            {text}
          </span>
        </div>
      )).reduce((acc, el, idx, arr) => {
        acc.push(el);
        if (idx < arr.length - 1) {
          acc.push(
            <hr
              key={`divider-${idx}`}
              className="border-t border-gray-300 my-2 w-full self-stretch"
              style={{ marginLeft: 0, marginRight: 0, width: "100%", alignSelf: "stretch" }}
            />
          );
        }
        return acc;
      }, [] as React.ReactElement[])}
      <style>{`
        /* Ellipsis for 1286px to 1280px to prevent text override/hide */
        @media (max-width: 1286px) and (min-width: 1280px) {
          .featured-link-text {
            max-width: 90px !important;
            white-space: nowrap !important;
            overflow: hidden !important;
            text-overflow: ellipsis !important;
            display: block !important;
          }
          .featured-links-container {
            overflow-y: auto !important;
            scrollbar-width: thin !important;
            max-height: 340px !important;
          }
          .featured-links-container::-webkit-scrollbar {
            width: 12px !important;
            background: #eee !important;
            display: block !important;
          }
          .featured-links-container::-webkit-scrollbar-thumb {
            background: #888 !important;
            border-radius: 8px !important;
          }
        }
        /* Only show vertical scrollbar for FeaturedLinks for screens wider than 1286px */
        @media (min-width: 1287px) {
          .featured-links-container {
            overflow-y: auto !important;
            scrollbar-width: thin !important;
            max-height: 340px !important;
          }
          .featured-links-container::-webkit-scrollbar {
            width: 12px !important;
            background: #eee !important;
            display: block !important;
          }
          .featured-links-container::-webkit-scrollbar-thumb {
            background: #888 !important;
            border-radius: 8px !important;
          }
        }
        /* Hide vertical scrollbar for FeaturedLinks at 1280px and below */
        @media (max-width: 1279px) {
          .featured-links-container {
            overflow-y: visible !important;
            scrollbar-width: none !important;
            max-height: none !important;
          }
          .featured-links-container::-webkit-scrollbar {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}

// Remove all global ellipsis CSS for 3 boxes' text
// Add this at the bottom of the file, outside the component, for global CSS
if (typeof window !== "undefined") {
  const style = document.createElement("style");
  style.innerHTML = `
    /* No ellipsis for featured-link-text anymore */
  `;
  document.head.appendChild(style);
}

function ArticleCard(): ReactElement {
  return (
    <div className="flex flex-col">
      <div
        className="bg-gray-200 w-full rounded mb-2"
        style={{
          height: "clamp(90px, 18vw, 150px)",
          minHeight: "90px",
          maxHeight: "150px",
        }}
      />
      <div
        className="font-medium text-xs mb-1"
        style={{
          maxWidth: "220px",
          lineHeight: "1.5",
          minHeight: "54px",
          whiteSpace: "normal",
          fontSize: "clamp(10px, 2vw, 14px)",
        }}
      >
        Torem ipsum dolor sit amet, consectetur adipiscing elit, nostra, per inceptos himenaeos.
      </div>
      <span className="text-xs text-black underline cursor-default" style={{ fontSize: "clamp(10px, 2vw, 14px)" }}>
        Read more on 1851 &gt;
      </span>
    </div>
  );
}

export default function FranchiseResearch() {
  return (
    <section
      className="mx-auto"
      style={{
        maxWidth: "1200px",
        minHeight: "350px",
        width: "100%",
        padding: "0 1vw",
      }}
    >
      <h1 className="text-3xl font-normal mb-4" style={{ fontSize: "clamp(20px, 4vw, 32px)" }}>
        Franchise Research
      </h1>
      <div
        className="flex flex-col xl:flex-row gap-4 xl:gap-8 items-start w-full"
        style={{ alignItems: "flex-start" }}
      >
        <div className="flex flex-col w-full xl:w-auto">
          <FeaturedCard />
          {/* When stacked (on small screens), show FeaturedArticle and FeaturedLinks below the card */}
          <div className="flex flex-col xl:hidden w-full">
            <FeaturedArticle />
            <FeaturedLinks />
          </div>
        </div>
        {/* On xl+ screens, show FeaturedArticle and FeaturedLinks side by side */}
        <div className="hidden xl:flex flex-col flex-1">
          <FeaturedArticle />
        </div>
        <div
          className="hidden xl:flex flex-col flex-1"
          style={{ marginTop: 0 }} // <-- Remove any marginTop
        >
          <FeaturedLinks />
        </div>
      </div>
      <style>{`
        @media (min-width: 1264px) {
          .xl\\:flex-row > .flex-1 {
            align-items: flex-start !important;
            margin-top: 0 !important;
          }
        }
        @media (max-width: 1264px) {
          section > div.flex-col.xl\\:flex-row {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
        }
      `}</style>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
        {Array.from({ length: 12 }).map((_, idx) => (
          <ArticleCard key={idx} />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <ArticleCard key={`extra-${idx}`} />
        ))}
      </div>
    </section>
  );
}

// Your friend used the template and flex layout for responsiveness, but did not add any extra UI enhancements or custom styles beyond the responsive flex/grid structure and basic Tailwind/CSS for layout.
// The code is already using flexbox and responsive classes for all main sections and cards.
