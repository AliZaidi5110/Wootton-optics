import { Clock, Info } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ArticleHero,
  ArticleSidebar,
  BookingBox,
  CheckList,
  Heading,
  Photo,
  RelatedArticles,
  Steps,
  paragraph,
} from "@/components/blog/ArticleParts";
import { ContentTable } from "@/components/eye-care/ContentBlocks";
import { FaqAccordion } from "@/components/eye-care/FaqAccordion";
import { RichText } from "@/components/eye-care/RichText";
import { freeHearingTestArticle as article } from "@/data/free-hearing-test-article";
import { getBlogPost } from "@/data/blog-posts";
import { blogArticleSchema } from "@/lib/blog-article-schema";
import { generateSEO } from "@/lib/seo";
import { IMAGES } from "@/lib/images";

export const revalidate = 86400;

export const metadata = generateSEO({
  title: article.metaTitle,
  description: article.metaDescription,
  path: article.path,
  image: IMAGES.clinic,
  keywords: article.keywords,
});

const sections = [
  { id: "screening-vs-consultation", heading: article.compare.heading },
  { id: "who", heading: article.who.heading },
  { id: "what-happens", heading: article.expect.heading },
  { id: "buying", heading: article.buying.heading },
  { id: "over-50s", heading: article.over50.heading },
  { id: "get-ready", heading: article.prepare.heading },
  { id: "hearing-aids", heading: article.hearingAids.heading },
  { id: "book", heading: article.book.heading },
  { id: "faq", heading: article.faqsHeading },
];

export default function FreeHearingTestArticlePage() {
  return (
    <>
      <ArticleHero
        title={article.title}
        breadcrumb={article.breadcrumb}
        author={article.author}
        datePublished={article.datePublished}
        dateModified={article.dateModified}
        readTime={getBlogPost(article.slug)?.readTime}
        image={article.heroImage}
      />

      <div className="bg-white py-12 sm:py-16">
        <div className="container grid gap-12 lg:grid-cols-12">
          <article className="min-w-0 space-y-14 lg:col-span-8 [&_section]:scroll-mt-28">
            <div className="space-y-5 border-l-4 border-primary pl-5">
              {article.intro.map((text) => (
                <p key={text.slice(0, 40)} className={paragraph}>
                  <RichText text={text} />
                </p>
              ))}
            </div>

            <section id="screening-vs-consultation">
              <Heading>{article.compare.heading}</Heading>
              <div className="[&>div]:mt-0">
                <ContentTable columns={article.compare.columns} rows={article.compare.rows} />
              </div>
            </section>

            <section id="who">
              <Heading>{article.who.heading}</Heading>
              <p className={paragraph}>{article.who.intro}</p>
              <CheckList items={article.who.items} />
              <p className="mt-6 flex items-start gap-3 rounded-xl border border-gold/40 bg-gold/10 p-4 leading-relaxed text-navy">
                <Info className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                {article.who.note}
              </p>
            </section>

            <section id="what-happens">
              <Heading>{article.expect.heading}</Heading>
              <div className="space-y-10">
                {[article.expect.screening, article.expect.consultation].map((visit) => (
                  <div key={visit.heading}>
                    <h3 className="mb-4 font-heading text-xl font-bold text-navy sm:text-2xl">
                      {visit.heading}
                    </h3>
                    <Steps steps={visit.steps} />
                  </div>
                ))}
              </div>
              <Photo {...article.expect.image} />
            </section>

            <section id="buying">
              <Heading>{article.buying.heading}</Heading>
              <p className={paragraph}>{article.buying.text}</p>
            </section>

            <section id="over-50s">
              <Heading>{article.over50.heading}</Heading>
              <p className={paragraph}>{article.over50.text}</p>
            </section>

            <section id="get-ready">
              <Heading>{article.prepare.heading}</Heading>
              <p className="font-semibold text-navy">{article.prepare.intro}</p>
              <ul className="mt-4 list-disc space-y-3 pl-6 text-lg leading-relaxed text-navy/85">
                {article.prepare.items.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            </section>

            <section id="hearing-aids">
              <Heading>{article.hearingAids.heading}</Heading>
              <p className={paragraph}>
                <RichText text={article.hearingAids.text} />
              </p>
              <Photo {...article.hearingAids.image} />
            </section>

            <section id="book">
              <Heading>{article.book.heading}</Heading>
              <p className={paragraph}>{article.book.text}</p>
              <div className="my-6 rounded-2xl border border-cream-dark bg-cream p-6">
                <div className="mb-3 flex items-center gap-3 font-heading text-xl font-bold text-navy">
                  <Clock className="h-5 w-5 text-primary" aria-hidden="true" />
                  {article.book.hoursHeading}
                </div>
                <ul className="divide-y divide-cream-dark">
                  {article.book.hours.map((line) => (
                    <li key={line} className="py-2.5 text-navy/90">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
              <BookingBox text={article.book.cta} />
            </section>
          </article>

          <ArticleSidebar
            sections={sections}
            bookingHref={article.bookingHref}
            cardTitle="Free hearing test"
            cardText="Free for adults aged 19 and over"
            buttonLabel="Book a free hearing test"
          />
        </div>
      </div>

      <FaqAccordion heading={article.faqsHeading} faqs={article.faqs} />

      <RelatedArticles slug={article.slug} />

      <JsonLd data={blogArticleSchema(article)} />
    </>
  );
}
