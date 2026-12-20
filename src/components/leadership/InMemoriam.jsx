import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { BASE_PATH, person } from "../../data/yousafChaudhryProfile";

import { Container, Section, SectionHeader } from "../ui";

import "./leadership.css";

export default function InMemoriam() {
  return (
    <Section>
      <Container>
        <SectionHeader
          eyebrow="In Memoriam"
          title="Remembering our comrades"
        />

        <div className="historical-leadership-grid">
          <Link to={BASE_PATH} className="historical-leader-card">
            <div className="historical-leader-card__image">
              <img src={person.portrait} alt={person.portraitAlt} />
            </div>

            <div className="historical-leader-card__content">
              <span>{person.datesEn}</span>

              <h3>{person.penNameEn}</h3>

              <p>
                {person.roleEn}. His life, his work for the movement and his
                writings.
              </p>

              <div>
                View biography
                <ArrowRight size={16} />
              </div>
            </div>
          </Link>
        </div>
      </Container>
    </Section>
  );
}
