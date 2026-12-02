// The standards listed on the landing page. Every URL here was checked to
// answer 200 on 2026-12-02; re-check when adding one.

export interface Link {
  label: string;
  url: string;
}

// Rows on each card, always in this order (see the key on the index page):
// overview, specs, guides, wiki, github, discussion.
export interface Standard {
  name: string;
  summary: string;
  legacy?: boolean;
  overview?: string; // management overview: iptc.org/standards/ page
  specs: Link[]; // normative documents and schemas, mostly iptc.org/std/
  guides: Link[]; // how to implement: guidelines, user guides
  wiki?: string; // Confluence space: change requests, release notes, implementation notes
  github: Link[];
  discussion?: string; // groups.io list
}

const wiki = (space: string) => `https://iptc.atlassian.net/wiki/spaces/${space}`;
const gh = (repo: string): Link => ({ label: repo, url: `https://github.com/iptc/${repo}` });

export const standards: Standard[] = [
  {
    name: 'NewsML-G2',
    summary: 'A single format for exchanging both individual items and packages of text, images, video, audio news and event or sports data.',
    wiki: wiki('NEWSMLG2'),
    overview: 'https://iptc.org/standards/newsml-g2/',
    specs: [{ label: 'Specification and schemas', url: 'https://iptc.org/std/NewsML-G2/' }],
    guides: [{ label: 'Guidelines', url: 'https://iptc.org/std/NewsML-G2/guidelines/' }],
    github: [gh('newsml-g2'), gh('python-newsmlg2')],
    discussion: 'https://groups.io/g/iptc-newsml-g2',
  },
  {
    name: 'NewsCodes',
    summary: 'Controlled vocabularies for news, including widely-used vocabularies such as Media Topics and Digital Source Type.',
    wiki: wiki('NEWSCODES'),
    overview: 'https://iptc.org/standards/newscodes/',
    specs: [
      { label: 'Vocabulary server (cv.iptc.org)', url: 'https://cv.iptc.org/newscodes/' },
      { label: 'Browse vocabularies', url: 'https://show.newscodes.org/' },
      { label: 'IPTC catalog', url: 'https://iptc.org/std/catalog/' },
    ],
    guides: [{ label: 'Guidelines', url: 'https://iptc.org/std/NewsCodes/guidelines/' }],
    github: [gh('catalog'), gh('sports-newscodes')],
    discussion: 'https://groups.io/g/iptc-newscodes',
  },
  {
    name: 'ninjs (News in JSON)',
    summary: 'A lightweight, easy-to-parse data interchange format for news content.',
    wiki: wiki('ninjs'),
    overview: 'https://iptc.org/standards/ninjs/',
    specs: [{ label: 'Specification and schemas', url: 'https://iptc.org/std/ninjs/' }],
    guides: [{ label: 'User guide', url: 'https://iptc.org/std/ninjs/userguide/' }],
    github: [gh('newsinjson')],
    discussion: 'https://groups.io/g/iptc-ninjs',
  },
  {
    name: 'RightsML',
    summary: 'A data model for marking up rights expressions about news content in a machine readable way.',
    wiki: wiki('RML'),
    overview: 'https://iptc.org/standards/rightsml/',
    specs: [{ label: 'Specification', url: 'https://iptc.org/std/RightsML/' }],
    guides: [],
    github: [gh('rightsml-dev')],
    discussion: 'https://groups.io/g/iptc-rightsml',
  },
  {
    name: 'SportsML',
    summary: 'An open, flexible standard for the interchange of sports data: scores, schedules, standings and statistics.',
    wiki: wiki('SPORTSML'),
    overview: 'https://iptc.org/standards/sportsml-g2/',
    specs: [{ label: 'Specification and schemas', url: 'https://iptc.org/std/SportsML/' }],
    guides: [{ label: 'Guidelines', url: 'https://iptc.org/std/SportsML/guidelines/' }],
    github: [gh('sportsml-3'), gh('sportsjs-dev'), gh('sportsml-python')],
    discussion: 'https://groups.io/g/iptc-sportsml',
  },
  {
    // Released after the old wiki was retired: no Confluence space, its documentation is sportschema.org.
    name: 'Sport Schema',
    summary: 'The next generation of sports data, based on SportsML and semantic web principles.',
    overview: 'https://iptc.org/standards/sport-schema/',
    specs: [
      { label: 'Ontologies', url: 'https://sportschema.org/ontologies/' },
      { label: 'Schema overview', url: 'https://sportschema.org/schema-overview/' },
    ],
    guides: [
      { label: 'sportschema.org', url: 'https://sportschema.org/' },
      { label: 'Examples', url: 'https://sportschema.org/examples/' },
      { label: 'Tools', url: 'https://sportschema.org/tools/' },
    ],
    github: [gh('sport-schema')],
    discussion: 'https://groups.io/g/iptc-sportsml',
  },
  {
    name: 'Photo Metadata',
    summary: 'IPTC Photo Metadata sets the industry standard for administrative, descriptive, and copyright information about images.',
    wiki: wiki('PMD'),
    overview: 'https://iptc.org/standards/photo-metadata/',
    specs: [{ label: 'Specification', url: 'https://iptc.org/std/photometadata/specification/' }],
    guides: [{ label: 'User guide', url: 'https://iptc.org/std/photometadata/documentation/userguide/' }],
    github: [gh('metawatch'), gh('pmd-chrome-extension')],
    discussion: 'https://groups.io/g/iptc-photometadata',
  },
  {
    name: 'Video Metadata Hub',
    summary: 'A common ground for video management: a set of video metadata properties which can be expressed using multiple technical standards.',
    wiki: wiki('VMHUB'),
    overview: 'https://iptc.org/standards/video-metadata-hub/',
    specs: [{ label: 'Recommendation', url: 'https://iptc.org/std/videometadatahub/recommendation/' }],
    guides: [],
    github: [gh('video-metadata-hub')],
    discussion: 'https://groups.io/g/iptc-videometadata',
  },
  {
    name: 'News Architecture (NAR)',
    summary: 'The model shared by the G2 family of standards.',
    wiki: wiki('NAR'),
    overview: 'https://iptc.org/standards/news-architecture/',
    specs: [{ label: 'Specification', url: 'https://iptc.org/std/NAR/' }],
    guides: [],
    github: [],
  },
  {
    name: 'IKOS',
    summary: 'IPTC Knowledge Organisation System: how IPTC models its concepts and vocabularies.',
    legacy: true,
    wiki: wiki('IKOS'),
    specs: [],
    guides: [],
    github: [gh('json-for-concepts-vocabularies')],
  },
  {
    name: 'rNews',
    summary: 'Vocabulary for annotating news in HTML, now part of schema.org.',
    legacy: true,
    wiki: wiki('rNews'),
    overview: 'https://iptc.org/standards/rnews/',
    specs: [{ label: 'Specification', url: 'https://iptc.org/std/rNews/' }],
    guides: [],
    github: [],
    discussion: 'https://groups.io/g/iptc-rnews',
  },
  {
    name: 'NewsML 1',
    summary: 'The first-generation XML news exchange format, succeeded by NewsML-G2.',
    legacy: true,
    wiki: wiki('NEWSML1'),
    overview: 'https://iptc.org/standards/newsml-1/',
    specs: [{ label: 'Specification', url: 'https://iptc.org/std/NewsML/' }],
    guides: [],
    github: [],
  },
  {
    name: 'NITF',
    summary: 'News Industry Text Format: XML for the structure of news articles.',
    legacy: true,
    wiki: wiki('NITF'),
    overview: 'https://iptc.org/standards/nitf/',
    specs: [{ label: 'Specification', url: 'https://iptc.org/std/NITF/' }],
    guides: [],
    github: [],
  },
];
