/** Shapes of the Notura copy. A locale that misses a field fails `astro check`. */

/**
 * Text with two marks: `**label**` for a button or menu name in the app and
 * `[text](key)` for a link, where key is a page of this product or an entry of
 * `noturaLinks`. Rendered by components/notura/Rich.astro.
 */
export type RichText = string;

export type Block = RichText | { list: RichText[] } | { steps: RichText[] };

export interface DocSection {
  id: string;
  heading: string;
  body: Block[];
}

export interface PageMeta {
  title: string;
  description: string;
}

export interface NamedText {
  name: string;
  text: string;
}

export interface NoturaCopy {
  ui: {
    skip: string;
    language: string;
    menu: string;
    footer: string;
    nav: { how: string; explore: string; plans: string; privacy: string };
    privacy: string;
    terms: string;
    deleteAccount: string;
    studio: string;
    updated: string;
    contents: string;
    tagline: string;
  };
  home: {
    meta: PageMeta;
    hero: { question: string; lead: string; soon: string; how: string };
    shots: { today: string; explore: string; progress: string; account: string; note: string };
    ways: { heading: string; intro: string; items: NamedText[]; after: string };
    explore: { heading: string; intro: string; more: string; protein: (grams: number) => string; note: string };
    progress: { heading: string; intro: string; items: NamedText[] };
    estimate: { heading: string; body: string[] };
    plans: {
      heading: string;
      intro: string;
      feature: string;
      free: string;
      premium: string;
      rows: { feature: string; free: string; premium: string }[];
      included: string;
      notIncluded: string;
      notes: string[];
    };
    data: { heading: string; intro: string; items: NamedText[] };
    /** Short answers a search or AI tool can quote; visible text, no FAQ markup. */
    questions: { heading: string; items: NamedText[] };
    facts: { heading: string; rows: { label: string; value: RichText }[] };
  };
  privacy: {
    meta: PageMeta;
    heading: string;
    intro: string;
    glance: { heading: string; what: string; where: string; rows: { what: string; where: string }[] };
    sections: DocSection[];
  };
  terms: { meta: PageMeta; heading: string; intro: string; sections: DocSection[] };
  deletion: {
    meta: PageMeta;
    heading: string;
    intro: string;
    sections: DocSection[];
    mailSubject: string;
    mailButton: string;
  };
}
