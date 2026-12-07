import { TriangleAlert, X } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ArticleHero,
  ArticleSidebar,
  BookingBox,
  Heading,
  Photo,
  RelatedArticles,
  paragraph,
} from "@/components/blog/ArticleParts";
import { ContentTable } from "@/components/eye-care/ContentBlocks";
import { FaqAccordion } from "@/components/eye-care/FaqAccordion";
import { RichText } from "@/components/eye-care/RichText";
import { earWaxSymptomsArticle as article } from "@/data/ear-wax-symptoms-article";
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
  { id: "signs", heading: article.signs.heading },
  { id: "see-a-gp", heading: article.urgent.heading },
  { id: "avoid", heading: article.avoid.heading },
  { id: "removal", heading: article.removal.heading },
  { id: "cost", heading: article.cost.heading },
  { id: "still-muffled", heading: article.stillMuffled.heading },
  { id: "book", heading: article.book.heading },
  { id: "faq", heading: article.faqsHeading },
];

export default function EarWaxSymptomsArticlePage() {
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

            <section id="signs">
              <Heading>{article.signs.heading}</Heading>
              <ul className="grid gap-4 sm:grid-cols-2">
                {article.signs.items.map((sign) => (
                  <li
                    key={sign.title}
                    className="rounded-2xl border border-cream-dark border-t-4 border-t-primary bg-white p-5 shadow-sm"
                  >
                    <h3 className="font-heading text-xl font-bold leading-snug text-navy">
                      {sign.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-navy/85">
                      <RichText text={sign.text} />
                    </p>
                  </li>
                ))}
              </ul>
              <Photo {...article.signs.image} />
            </section>

            <section
              id="see-a-gp"
              className="rounded-2xl border-2 border-gold/60 bg-gold/10 p-6 sm:p-8"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/30 text-accent">
                  <TriangleAlert className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-heading text-2xl font-bold text-navy">
                    {article.urgent.heading}
                  </h2>
                  <p className="mt-3 leading-relaxed text-navy/90">{article.urgent.text}</p>
                </div>
              </div>
            </section>

            <section id="avoid">
              <Heading>{article.avoid.heading}</Heading>
              <ul className="space-y-3">
                {article.avoid.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-cream-dark bg-cream p-4"
                  >
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <X className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="leading-relaxed text-navy/90">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="removal">
              <Heading>{article.removal.heading}</Heading>
              <p className={paragraph}>
                <RichText text={article.removal.text} />
              </p>
              <Photo {...article.removal.image} />
            </section>

            <section id="cost">
              <Heading>{article.cost.heading}</Heading>
              <div className="[&>div]:mt-0">
                <ContentTable columns={article.cost.columns} rows={article.cost.rows} />
              </div>
              <p className={`mt-6 ${paragraph}`}>
                <RichText text={article.cost.outro} />
              </p>
            </section>

            <section id="still-muffled">
              <Heading>{article.stillMuffled.heading}</Heading>
              <p className={paragraph}>
                <RichText text={article.stillMuffled.text} />
              </p>
            </section>

            <section id="book">
              <Heading>{article.book.heading}</Heading>
              <p className={`mb-6 ${paragraph}`}>
                <RichText text={article.book.text} />
              </p>
              <BookingBox text={article.book.cta} />
            </section>
          </article>

          <ArticleSidebar sections={sections} bookingHref={article.bookingHref} />
        </div>
      </div>

      <FaqAccordion heading={article.faqsHeading} faqs={article.faqs} />

      <RelatedArticles slug={article.slug} />

      <JsonLd data={blogArticleSchema(article)} />
    </>
  );
}
