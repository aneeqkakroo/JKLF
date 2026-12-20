import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import {
  BASE_PATH,
  person,
  visibleWritings,
} from "../data/yousafChaudhry";

import useDocumentTitle from "../lib/useDocumentTitle";
import { writingsMeta } from "../lib/memorialMeta";

import { Container } from "../components/ui";
import { WritingCard } from "../components/memorial/MemorialParts";

import "@fontsource/noto-nastaliq-urdu/400.css";
import "@fontsource/noto-nastaliq-urdu/700.css";
import "../components/memorial/memorial.css";

export default function YousafChaudhryWritings() {
  useDocumentTitle(writingsMeta().title);

  return (
    <>
      <section className="memorial-hero memorial-hero--compact">
        <Container>
          <Link to={BASE_PATH} className="memorial-back">
            <ArrowLeft size={16} />
            {person.penNameEn}
          </Link>

          <h1>
            <span className="memorial-urdu" lang="ur" dir="rtl">
              {person.penNameUr} کی تحریریں
            </span>
            <span className="memorial-hero__name-en">
              Writings of {person.penNameEn}
            </span>
          </h1>
        </Container>
      </section>

      <section className="memorial-writings-band memorial-writings-band--page">
        <Container>
          <div className="memorial-writings-grid">
            {visibleWritings.map((item) => (
              <WritingCard key={item.slug} item={item} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
