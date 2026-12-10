// Everything the pages, the sitemap and the structured data agree on about this
// site living at one canonical origin.

export const SITE_URL = 'https://lepc.dev';

export const SITE_NAME = 'Luís Carvalho';

// Absolute, because Open Graph consumers do not resolve relative URLs.
export const OG_IMAGE = `${SITE_URL}/og.png`;
export const OG_IMAGE_ALT = 'Luís Carvalho - Senior Full Stack Developer, lepc.dev';

// Trailing slashes to match `trailingSlash: 'always'`, so the sitemap, the
// canonical tags and the files the host actually serves are the same URLs.
export const ROUTES = ['/', '/work/', '/play/', '/explore/', '/connect/', '/resume/'] as const;

export const absolute = (path: string) => new URL(path, SITE_URL).href;

// Structured data lets search engines tie the name, the profiles and the work
// together as one entity, which plain prose on the page cannot express.
export const personSchema = {
	'@context': 'https://schema.org',
	'@type': 'Person',
	'@id': `${SITE_URL}/#luis-carvalho`,
	name: 'Luís Carvalho',
	url: SITE_URL,
	image: absolute('/photo-luis.webp'),
	jobTitle: 'Senior Full Stack Developer',
	description:
		'Senior full stack developer in Porto building production ERP, web and mobile apps with Python and TypeScript: Odoo modules, integrations and React Native.',
	email: 'mailto:prazerescarvalho@gmail.com',
	worksFor: { '@type': 'Organization', name: 'Eclypsys' },
	alumniOf: [
		{ '@type': 'EducationalOrganization', name: 'Code for All_' },
		{ '@type': 'EducationalOrganization', name: 'Faculdade de Ciências da Universidade do Porto' }
	],
	address: { '@type': 'PostalAddress', addressLocality: 'Porto', addressCountry: 'PT' },
	knowsLanguage: ['en', 'pt'],
	knowsAbout: [
		'Python',
		'TypeScript',
		'JavaScript',
		'Dart',
		'Java',
		'SQL',
		'Rust',
		'Odoo',
		'React Native',
		'Expo',
		'Flutter',
		'React',
		'SvelteKit',
		'Node.js',
		'FastAPI',
		'PostgreSQL',
		'Redis',
		'Docker',
		'ERP development',
		'Mobile app development',
		'Full-stack web development'
	],
	sameAs: ['https://github.com/LemanuelPC', 'https://www.linkedin.com/in/le-pc/']
};

// Google's profile-page type: tells search the home page is about one person,
// the Person node above, rather than a site that merely mentions him.
export const profilePageSchema = {
	'@type': 'ProfilePage',
	'@id': `${SITE_URL}/#profile`,
	url: absolute('/'),
	name: 'Luís Carvalho - Senior Full Stack Developer',
	inLanguage: 'en',
	mainEntity: { '@id': `${SITE_URL}/#luis-carvalho` },
	isPartOf: { '@id': `${SITE_URL}/#website` }
};

export const websiteSchema = {
	'@context': 'https://schema.org',
	'@type': 'WebSite',
	'@id': `${SITE_URL}/#website`,
	url: SITE_URL,
	name: SITE_NAME,
	inLanguage: 'en',
	publisher: { '@id': `${SITE_URL}/#luis-carvalho` }
};

// Svelte cannot hold a literal <script> in a template, so schema goes in through
// {@html}. Escaping `<` keeps a value in the data from closing the tag early.
export const jsonLd = (schema: object) =>
	`<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}<\/script>`;
