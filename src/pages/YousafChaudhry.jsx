import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

import {
  biographyEn,
  biographyUr,
  closingQuoteUr,
  findWriting,
  person,
  photos,
  quotes,
  visibleWritings,
  writingPath,
} from "../data/yousafChaudhry";

import { biographyMeta } from "../lib/memorialMeta";
import useDocumentTitle from "../lib/useDocumentTitle";

import { Container } from "../components/ui";
import {
  JsonLd,
  Paragraph,
  WritingCard,
} from "../components/memorial/MemorialParts";

import "@fontsource/noto-nastaliq-urdu/400.css";
import "@fontsource/noto-nastaliq-urdu/700.css";
import "../components/memorial/memorial.css";

export default function YousafChaudhry() {
  const meta = biographyMeta();

  useDocumentTitle(meta.title);

  // A quote is shown only when its article is (held articles stay hidden).
  const shownQuotes = quotes.filter((quote) => findWriting(quote.slug));

  return (
    <>
      <JsonLd data={meta.schema} />

      <section className="memorial-hero">
        <Container>
          <Link to="/leadership" className="memorial-back">
            <ArrowLeft size={16} />
            Leadership
          </Link>

          <div className="memorial-hero__grid">
            <img
              className="memorial-hero__portrait"
              src={person.portrait}
              alt={person.portraitAlt}
              width="723"
              height="900"
              fetchPriority="high"
            />

            <div className="memorial-hero__text">
              <h1>
                <span className="memorial-urdu" lang="ur" dir="rtl">
                  {person.nameUr}
                </span>
                <span className="memorial-hero__name-en">
                  {person.nameEn}
                </span>
              </h1>

              <p className="memorial-hero__pen">
                <span lang="ur" dir="rtl">({person.penNameUr})</span>
                {" · "}
                {person.penNameEn}
              </p>

              <p className="memorial-hero__dates">{person.datesEn}</p>

              <p className="memorial-hero__role">{person.roleEn}</p>

              <p className="memorial-hero__dua" lang="ar" dir="rtl">
                إِنَّا لِلّٰهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ
              </p>
            </div>
          </div>
        </Container>
      </section>

      <div className="memorial-urdu-page" lang="ur" dir="rtl">
        <Container narrow>
          <p className="memorial-lead">{biographyUr.intro}</p>

          {biographyUr.sections.map((section) => (
            <section key={section.heading} className="memorial-section">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((text) => (
                <Paragraph
                  key={text.slice(0, 40)}
                  text={text}
                  videoUrl={person.videoUrl}
                  videoLabel={biographyUr.videoLabel}
                />
              ))}
            </section>
          ))}

          <section className="memorial-section">
            <h2>ان کی فکر</h2>

            <div className="memorial-quotes">
              {shownQuotes.map((quote) => (
                <figure key={quote.slug} className="memorial-quote">
                  <blockquote>
                    {quote.verse ? (
                      quote.verse.map((line) => <span key={line}>{line}</span>)
                    ) : (
                      <span>{quote.text}</span>
                    )}
                  </blockquote>
                  <figcaption>
                    <Link to={writingPath(quote.slug)}>
                      {findWriting(quote.slug).title}
                    </Link>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </Container>

        <section className="memorial-writings-band">
          <Container>
            <div className="memorial-writings-band__head">
              <h2>ان کی تحریریں</h2>
              <Link to="/leadership/yousaf-chaudhry/writings" dir="ltr">
                His writings (in Urdu)
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="memorial-writings-grid">
              {visibleWritings.map((item) => (
                <WritingCard key={item.slug} item={item} />
              ))}
            </div>
          </Container>
        </section>

        <Container narrow>
          <section className="memorial-section">
            <h2>{biographyUr.passing.heading}</h2>
            {biographyUr.passing.paragraphs.map((text) => (
              <p key={text.slice(0, 40)}>{text}</p>
            ))}
          </section>

          <figure className="memorial-closing">
            <blockquote>«{closingQuoteUr.text}»</blockquote>
            <figcaption>
              <Link to={writingPath(closingQuoteUr.slug)}>
                {person.penNameUr}
              </Link>
            </figcaption>
          </figure>

          <div className="memorial-photos">
            {photos.map((photo) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
              />
            ))}
          </div>
        </Container>
      </div>

      <section className="memorial-english" lang="en">
        <Container narrow>
          <span className="ui-eyebrow">In English</span>
          <h2>{person.nameEn}</h2>

          <p className="memorial-english__lead">{biographyEn.intro}</p>

          {biographyEn.sections.map((section) => (
            <div key={section.heading}>
              <h3>{section.heading}</h3>
              {section.paragraphs.map((text) => (
                <Paragraph
                  key={text.slice(0, 40)}
                  text={text}
                  videoUrl={person.videoUrl}
                  videoLabel={biographyEn.videoLabel}
                />
              ))}
            </div>
          ))}

          <p className="memorial-english__quote">{biographyEn.closingQuote}</p>
        </Container>
      </section>
    </>
  );
}
