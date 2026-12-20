import { Link } from "react-router-dom";

import {
  formatDateUr,
  writingPath,
} from "../../data/yousafChaudhry";

// Plain share links: no scripts or tracking from the social networks.
export function ShareLinks({ url, title }) {
  const encodedUrl = encodeURIComponent(url);
  const text = encodeURIComponent(`${title}\n`);

  const links = [
    {
      label: "WhatsApp",
      href: `https://wa.me/?text=${text}${encodedUrl}`,
    },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      label: "X",
      href: `https://x.com/intent/post?text=${text}&url=${encodedUrl}`,
    },
  ];

  return (
    <div className="memorial-share" dir="ltr">
      <span>Share · شیئر کریں</span>

      <div>
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}

export function HeldNotice() {
  return (
    <p className="memorial-held" dir="ltr">
      Held for JKLF's editorial check. This preview only: it is not on the
      live site or in the sitemap.
    </p>
  );
}

export function WritingCard({ item }) {
  return (
    <Link
      to={writingPath(item.slug)}
      className="memorial-writing-card"
      lang="ur"
      dir="rtl"
    >
      <span className="memorial-writing-card__kind">
        {item.kind[0]}
        {item.date && ` · ${formatDateUr(item.date)}`}
        {item.held && " · زیرِ نظرِ ثانی"}
      </span>

      <h3>{item.title}</h3>

      <p>{item.description[0]}</p>
    </Link>
  );
}

// Turns "{video}" in a paragraph into a link.
export function Paragraph({ text, videoUrl, videoLabel }) {
  const [before, after] = text.split("{video}");

  return (
    <p>
      {before}
      {after !== undefined && (
        <>
          <a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {videoLabel}
          </a>
          {after}
        </>
      )}
    </p>
  );
}

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
