// Prerendered to build/sitemap.xml, so it is a plain file on the static host and
// stays in step with ROUTES rather than being kept up to date by hand.
import { execFileSync } from 'node:child_process';
import { ROUTES, absolute } from '$lib/seo';

export const prerender = true;

// What each page is built from, so its <lastmod> is the last commit that touched
// what a visitor actually sees there. Google only trusts lastmod when it tracks
// real changes, so a build date stamped on every URL would be worse than none.
// changefreq and priority are left out: Google ignores both.
const SOURCES: Record<(typeof ROUTES)[number], string[]> = {
	'/': ['src/routes/+page.svelte', 'src/lib/seo.ts'],
	'/work/': ['src/routes/work', 'src/lib/data/projects.ts'],
	'/play/': ['src/routes/play', 'src/lib/data/projects.ts'],
	'/explore/': ['src/routes/explore', 'src/lib/data/projects.ts'],
	'/connect/': ['src/routes/connect'],
	'/resume/': ['src/routes/resume', 'static/resume.pdf']
};

// Needs full history: the deploy checks out with fetch-depth 0 for this. Without
// git (or with a shallow clone) the date is simply omitted.
function lastCommitDate(paths: string[]): string | null {
	try {
		const date = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...paths], {
			encoding: 'utf8'
		}).trim();
		return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null;
	} catch {
		return null;
	}
}

export function GET() {
	const urls = ROUTES.map((route) => {
		const lastmod = lastCommitDate(SOURCES[route]);
		return `\t<url>\n\t\t<loc>${absolute(route)}</loc>\n${lastmod ? `\t\t<lastmod>${lastmod}</lastmod>\n` : ''}\t</url>`;
	}).join('\n');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
		{ headers: { 'content-type': 'application/xml' } }
	);
}
