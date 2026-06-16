import Link from 'next/link';

export type Feature = {
  title: string;
  text: string;
};

export type PageData = {
  heading?: string;
  subheading?: string;
  heroImage?: string;
  primaryCtaLabel?: string;
  primaryCtaUrl?: string;
  bodyHeading?: string;
  bodyText?: string;
  features?: Feature[];
};

type Props = {
  /** Path to the content file, e.g. "content/pages/home.json". */
  objectId: string;
  content: PageData;
};

/**
 * Renders a page from its content JSON.
 *
 * Visual Editor annotations:
 *  - data-sb-object-id  -> the content file this section maps to
 *  - data-sb-field-path -> the field name inside that JSON file
 *
 * Field paths concatenate down the tree, so a leading "." makes a path
 * relative to its parent (e.g. "features" + ".0" + ".title" = features.0.title).
 */
export default function PageContent({ objectId, content }: Props) {
  return (
    <article className="page" data-sb-object-id={objectId}>
      <section className="hero">
        {content.heroImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="hero-image"
            src={content.heroImage}
            alt=""
            data-sb-field-path="heroImage"
          />
        )}
        {content.heading && (
          <h1 className="hero-heading" data-sb-field-path="heading">
            {content.heading}
          </h1>
        )}
        {content.subheading && (
          <p className="hero-subheading" data-sb-field-path="subheading">
            {content.subheading}
          </p>
        )}
        {content.primaryCtaLabel && content.primaryCtaUrl && (
          <Link
            className="cta"
            href={content.primaryCtaUrl}
            data-sb-field-path="primaryCtaLabel"
          >
            {content.primaryCtaLabel}
          </Link>
        )}
      </section>

      <section className="body">
        {content.bodyHeading && (
          <h2 data-sb-field-path="bodyHeading">{content.bodyHeading}</h2>
        )}
        {content.bodyText && <p data-sb-field-path="bodyText">{content.bodyText}</p>}
      </section>

      {content.features && content.features.length > 0 && (
        <section className="features" data-sb-field-path="features">
          {content.features.map((feature, index) => (
            <div className="feature" key={index} data-sb-field-path={`.${index}`}>
              <h3 data-sb-field-path=".title">{feature.title}</h3>
              <p data-sb-field-path=".text">{feature.text}</p>
            </div>
          ))}
        </section>
      )}
    </article>
  );
}
