import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import {
  BASE_PATH,
  findWriting,
  formatDateUr,
  person,
  visibleWritings,
} from "../data/yousafChaudhry";

import useDocumentTitle from "../lib/useDocumentTitle";
import { SITE_URL, writingMeta } from "../lib/memorialMeta";

import { Container } from "../components/ui";
import {
  HeldNotice,
  JsonLd,
  ShareLinks,
  WritingCard,
} from "../components/memorial/MemorialParts";

import "@fontsource/noto-nastaliq-urdu/400.css";
import "@fontsource/noto-nastaliq-urdu/700.css";
import "../components/memorial/memorial.css";

function Block({ block, id }) {
  switch (block.t) {
    case "h":
      return <h2 id={id}>{block.text}</h2>;
    case "ul":
      return (
        <ul>
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case "verse":
      return (
        <div className="memorial-verse">
          {block.lines.map((line, i) => (
            <span key={i}>{line}</span>
          ))}
        </div>
      );
    case "sign":
      return <p className="memorial-sign">{block.text}</p>;
    default:
      // Keep his line breaks as he typed them.
      return (
        <p>
          {block.lines.map((line, i) => (
            <span key={i}>
              {i > 0 && <br />}
              {line}
            </span>
          ))}
        </p>
      );
  }
}

export default function YousafChaudhryWriting() {
  const { slug } = useParams();
  const item = findWriting(slug);

  useDocumentTitle(item ? writingMeta(item).title : null);

  if (!item) {
    return <Navigate to={`${BASE_PATH}/writings`} replace />;
  }

  const meta = writingMeta(item);
  const headings = item.blocks.filter((block) => block.t === "h");
  let headingIndex = 0;

  const index = visibleWritings.indexOf(item);
  const more = [1, 2, 3]
    .map((step) => visibleWritings[(index + step) % visibleWritings.length])
    .filter((other) => other !== item);

  return (
    <>
      <JsonLd data={meta.schema} />

      <article className="memorial-article" lang="ur" dir="rtl">
        <Container narrow>
          <nav className="memorial-article__back" dir="ltr">
            <Link to={BASE_PATH}>
              <ArrowLeft size={16} />
              Back to biography · سوانح پر واپس
            </Link>
          </nav>

          {item.held && <HeldNotice />}

          <header className="memorial-article__header">
            <span className="memorial-article__kind">{item.kind[0]}</span>

            <h1>{item.title}</h1>

            {item.subtitle && (
              <p className="memorial-article__subtitle">{item.subtitle}</p>
            )}

            <Link to={BASE_PATH} className="memorial-byline">
              <img
                src={person.portraitSmall}
                alt=""
                width="48"
                height="60"
              />
              <span>
                <strong>{person.penNameUr}</strong>
                {item.date && <small>{formatDateUr(item.date)}</small>}
              </span>
            </Link>
          </header>

          {item.credit && (
            <p className="memorial-credit">
              {item.credit[0]}
              <span dir="ltr" lang="en">{item.credit[1]}</span>
            </p>
          )}

          {item.toc && headings.length > 0 && (
            <nav className="memorial-toc" aria-label="فہرست">
              <strong>فہرست</strong>
              <ol>
                {headings.map((heading, i) => (
                  <li key={i}>
                    <a href={`#section-${i + 1}`}>{heading.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className={`memorial-article__body ${item.verse ? "memorial-article__body--verse" : ""}`}>
            {item.blocks.map((block, i) => (
              <Block
                key={i}
                block={block}
                id={block.t === "h" ? `section-${++headingIndex}` : undefined}
              />
            ))}
          </div>

          {item.scan && (
            <figure className="memorial-scan">
              <a href={item.scan.src} target="_blank" rel="noopener noreferrer">
                <img
                  src={item.scan.src}
                  alt={`${item.scan.caption[0]} میں شائع شدہ کالم کا عکس — Scan of the column in ${item.scan.caption[1]}`}
                  width={item.scan.width}
                  height={item.scan.height}
                  loading="lazy"
                />
              </a>
              <figcaption>
                {item.scan.caption[0]}
                <span dir="ltr" lang="en">{item.scan.caption[1]}</span>
              </figcaption>
            </figure>
          )}

          <ShareLinks url={`${SITE_URL}${meta.path}`} title={item.title} />
        </Container>
      </article>

      <section className="memorial-writings-band" lang="ur" dir="rtl">
        <Container>
          <div className="memorial-writings-band__head">
            <h2>یوسف چوہدری کی مزید تحریریں</h2>
            <Link to={`${BASE_PATH}/writings`} dir="ltr">
              More writings by {person.penNameEn}
            </Link>
          </div>

          <div className="memorial-writings-grid">
            {more.map((other) => (
              <WritingCard key={other.slug} item={other} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
