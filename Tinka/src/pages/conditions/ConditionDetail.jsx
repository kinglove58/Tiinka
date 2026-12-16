import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import { Link, useParams } from "react-router-dom";
import { FiArrowRight, FiShield } from "react-icons/fi";
import BookingLink from "../../components/BookingLink";
import CanonicalLink from "../../components/CanonicalLink";
import PortableText from "./portableText";
import {
  getConditionHub,
  getConditionHubPath,
  getConditionTopicPath,
} from "./conditionHubData";
import {
  buildBrandedSeoTitle,
  normalizeMetaDescription,
} from "../../utils/seoText";

const BASE_URL = "https://tinkahealthservices.com";

const textFromBlocks = (blocks = []) =>
  blocks
    .flatMap((block) => block?.children || [])
    .map((child) => child?.text || "")
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

const getAbsoluteImage = (image) => {
  if (!image) return `${BASE_URL}/images/logo/Tinka_health_logo.png`;
  return image.startsWith("http") ? image : `${BASE_URL}${image}`;
};

const ConditionDetail = () => {
  const { slug } = useParams();
  const baseCondition = useMemo(() => getConditionHub(slug), [slug]);
  const [fetchedCondition, setFetchedCondition] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setFetchedCondition(null);
    if (baseCondition && !baseCondition.body) {
      const jsonSlug = baseCondition.sanitySlug || baseCondition.slug;
      if (jsonSlug && baseCondition._id) {
        fetch(`/data/conditions/${jsonSlug}.json`, { signal: controller.signal })
          .then(res => {
            if (!res.ok) throw new Error(`Condition request failed: ${res.status}`);
            return res.json();
          })
          .then(data => setFetchedCondition(data))
          .catch(err => {
            if (err.name !== "AbortError") console.error("Failed to load full condition data", err);
          });
      }
    }
    return () => controller.abort();
  }, [baseCondition]);

  const condition = fetchedCondition ? { ...baseCondition, ...fetchedCondition } : baseCondition;

  if (!condition) {
    return (
      <main className="bg-[#f4f8fc] px-4 pb-16 pt-28 text-center text-[#06192f]">
        <h1 className="text-3xl font-extrabold">Condition page not found</h1>
        <Link
          to="/conditions"
          className="mt-5 inline-flex font-bold text-[#005ab0] hover:text-[#00427f]"
        >
          View all conditions
        </Link>
      </main>
    );
  }

  const canonicalUrl = `${BASE_URL}${getConditionHubPath(condition)}`;
  const fallbackDescription =
    condition.summary ||
    textFromBlocks(condition.body).slice(0, 155) ||
    `${condition.title} care information from Tinka Health Services.`;
  const description = normalizeMetaDescription(
    condition.metaDescription || fallbackDescription,
    `${condition.title} care guide with symptoms, treatment options, ongoing care, telehealth access, and insurance-friendly care.`,
  );
  const title = buildBrandedSeoTitle(
    condition.seoTitle || `${condition.title} Care Guide`,
  );
  const keywords = Array.isArray(condition.keywords)
    ? condition.keywords.join(", ")
    : condition.keywords ||
      `${condition.title}, psychiatric evaluation, ongoing care, telehealth psychiatry, Maryland, Washington DC, Virginia`;
  const ogImage = getAbsoluteImage(condition.image);
  const visibleSections = condition.sections.filter(
    (section) => (section.topics || []).length > 0,
  );

  return (
    <main className="bg-[#f4f8fc] text-[#06192f]">
      <CanonicalLink href={canonicalUrl} />
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={ogImage} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalWebPage",
            name: title,
            url: canonicalUrl,
            description,
            about: {
              "@type": "MedicalCondition",
              name: condition.title,
            },
            publisher: {
              "@type": "MedicalOrganization",
              name: "Tinka Health Services",
              url: BASE_URL,
            },
          })}
        </script>
      </Helmet>

      <section className="bg-white px-4 py-16 pt-28 md:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          
          <div className="grid gap-8 lg:grid-cols-[0.9fr_0.55fr] lg:items-center">
            <div>
              <h1 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">
                {condition.title}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
                {condition.summary || description}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <BookingLink className="inline-flex items-center justify-center gap-2 rounded-full bg-[#005ab0] px-6 py-4 font-bold text-white shadow-[0_16px_35px_rgba(0,90,176,0.22)] transition hover:bg-[#00427f]">
                  Book an Appointment
                  <FiArrowRight aria-hidden="true" />
                </BookingLink>
                <Link
                  to="/insurance-we-accept"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#9fc8ee] bg-white px-6 py-4 font-bold text-[#005ab0] shadow-sm transition hover:border-[#005ab0] hover:bg-[#f4f9fd]"
                >
                  <FiShield aria-hidden="true" />
                  Check Insurance
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-[#cfe3f6] bg-[#f8fbff] shadow-sm">
              <img
                src={condition.image}
                alt={condition.imageAlt}
                className="h-72 w-full object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      <nav
        aria-label={`${condition.title} topic clusters`}
        className="sticky top-20 z-30 border-y border-[#d6e8f7] bg-white/95 px-4 py-4 backdrop-blur md:px-8 lg:px-12"
      >
        <div className="mx-auto flex max-w-7xl gap-3 overflow-x-auto">
          {visibleSections.map((section) => (
            <a
              key={section.slug}
              href={`#${section.slug}`}
              className="whitespace-nowrap rounded-full border border-[#cfe3f6] bg-[#f8fbff] px-4 py-2 text-sm font-bold text-[#005ab0] transition hover:border-[#005ab0] hover:bg-[#eaf5ff]"
            >
              {section.title}
            </a>
          ))}
        </div>
      </nav>

      <section className="px-4 py-12 md:px-8 md:py-16 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-10">
          {condition.body && (
            <article className="rounded-lg border border-[#cfe3f6] bg-white p-6 shadow-sm md:p-8">
              <PortableText value={condition.body} />
            </article>
          )}

          {visibleSections.map((section, index) => (
            <SectionCluster
              key={section.slug}
              condition={condition}
              section={section}
              index={index}
              total={visibleSections.length}
            />
          ))}
        </div>
      </section>
    </main>
  );
};

const SectionCluster = ({ condition, section, index, total }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const topics = section.topics || [];
  const visibleCount = Number.isFinite(section.visibleCount)
    ? section.visibleCount
    : 5;
  const shownTopics = isExpanded ? topics : topics.slice(0, visibleCount);
  const hasMore = topics.length > visibleCount;
  const image = section.image || condition.image;
  const imageAlt = section.imageAlt || condition.imageAlt;

  return (
    <article
      id={section.slug}
      className="scroll-mt-36 rounded-lg border border-[#cfe3f6] bg-white p-5 shadow-sm md:p-8"
    >
      <div className="border-b border-[#d6e8f7] pb-4">
        <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#005ab0]">
          {index + 1} of {total} / {section.title}
        </p>
      </div>

      <div className="mt-7 grid gap-7 lg:grid-cols-[minmax(280px,410px)_minmax(0,1fr)] lg:items-start">
        <div className="lg:sticky lg:top-36">
          <div className="overflow-hidden rounded-lg border border-[#cfe3f6] bg-[#f8fbff] shadow-sm">
            <img
              src={image}
              alt={imageAlt}
              className="h-64 w-full object-cover sm:h-80 lg:h-[520px]"
              loading="lazy"
            />
          </div>
        </div>

        <div className="min-w-0">
          <h2 className="text-3xl font-extrabold leading-tight md:text-4xl">
            {section.title}
          </h2>
          {section.summary && (
            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-700 md:text-lg">
              {section.summary}
            </p>
          )}

          <div className="mt-7 divide-y divide-[#d6e8f7] border-y border-[#d6e8f7]">
            {shownTopics.map((topic) => (
              <TopicRow
                key={topic.slug}
                condition={condition}
                topic={topic}
              />
            ))}
          </div>

          {hasMore && (
            <button
              type="button"
              onClick={() => setIsExpanded((current) => !current)}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#9fc8ee] bg-white px-5 py-3 font-bold text-[#005ab0] shadow-sm transition hover:border-[#005ab0] hover:bg-[#f4f9fd]"
              aria-expanded={isExpanded}
            >
              {isExpanded ? "Show less" : "View more"}
              <FiArrowRight
                aria-hidden="true"
                className={`transition ${isExpanded ? "-rotate-90" : ""}`}
              />
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

const TopicRow = ({ condition, topic }) => {
  const className =
    "group block py-6 transition hover:bg-[#f8fbff] md:px-4";
  const content = (
    <>
      <h3 className="text-2xl font-extrabold leading-tight text-[#06192f]">
        {topic.title}
      </h3>
      <p className="mt-3 max-w-3xl leading-7 text-slate-700">
        {topic.summary || "Read this topic guide from Tinka Health Services."}
      </p>
      <span className="mt-4 inline-flex items-center gap-2 font-extrabold text-[#005ab0] underline decoration-2 underline-offset-8 transition group-hover:text-[#00427f]">
        View more
        <FiArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition group-hover:translate-x-1"
        />
      </span>
    </>
  );

  if (topic.href?.startsWith("/")) {
    return (
      <Link to={topic.href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <Link to={getConditionTopicPath(condition, topic)} className={className}>
      {content}
    </Link>
  );
};

export default ConditionDetail;
