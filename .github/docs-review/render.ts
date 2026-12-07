import { existsSync, readFileSync } from 'node:fs';
import { join, normalize } from 'node:path';

interface Finding {
	file: string;
	line: number;
	title: string;
	problem: string;
}

interface ReviewResult {
	status: 'not_affected' | 'up_to_date' | 'needs_update' | 'could_not_check';
	findings: Finding[];
}

const MARKER = '<!-- potty-docs-review -->';

function clean(text: string): string {
	return text
		.replace(/[\r\n]+/g, ' ')
		.replace(/[<>]/g, (c) => (c === '<' ? '&lt;' : '&gt;'))
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/`/g, "'")
		.replace(/@([a-zA-Z0-9])/g, '@\u200b$1')
		.trim();
}

function safeFilePath(raw: string): string | null {
	const cleaned = normalize(raw.replace(/^\/+/, '').replace(/^website\//, ''));
	if (!cleaned || cleaned.startsWith('..') || cleaned.includes('://')) return null;
	return cleaned;
}

function encodePath(file: string): string {
	return file
		.split('/')
		.map((part) => encodeURIComponent(part))
		.join('/');
}

const resultPath = process.argv[2];
const websiteDir = process.argv[3];
const docsRepo = process.env.DOCS_REPO ?? '';
const websiteSha = process.env.WEBSITE_SHA ?? '';
const websiteLabel = process.env.WEBSITE_LABEL ?? `${docsRepo} develop`;
const runUrl = process.env.RUN_URL ?? '';

let parsed: ReviewResult | null = null;
try {
	const raw = readFileSync(resultPath, 'utf8').trim();
	if (raw) parsed = JSON.parse(raw) as ReviewResult;
} catch {
	parsed = null;
}

const lines: string[] = [MARKER, ''];

if (!parsed || parsed.status === 'could_not_check') {
	lines.push(`**Docs Review:** Could not check \`${clean(websiteLabel)}\`.`);
	if (runUrl) lines.push('', `[View workflow run](${runUrl})`);
	process.stdout.write(lines.join('\n') + '\n');
	process.exit(0);
}

if (parsed.status === 'not_affected') {
	lines.push(`**Docs Review:** No user-facing docs affected (\`${clean(websiteLabel)}\`).`);
	process.stdout.write(lines.join('\n') + '\n');
	process.exit(0);
}

if (parsed.status === 'up_to_date') {
	lines.push(`**Docs Review:** User-facing docs are up to date (\`${clean(websiteLabel)}\`).`);
	process.stdout.write(lines.join('\n') + '\n');
	process.exit(0);
}

lines.push(`**Docs Review:** User-facing docs need updates before merging (\`${clean(websiteLabel)}\`).`, '');

if (parsed.findings.length === 0) {
	lines.push(`- Docs mismatch reported without specific file findings. [View workflow run](${runUrl})`);
} else {
	for (const f of parsed.findings) {
		const rel = safeFilePath(f.file);
		const exists = rel !== null && websiteDir && existsSync(join(websiteDir, rel));
		const loc =
			rel && exists && websiteSha && docsRepo
				? `[${rel}:${f.line}](https://github.com/${docsRepo}/blob/${websiteSha}/${encodePath(rel)}#L${f.line})`
				: rel
					? `\`${rel}:${f.line}\``
					: '';
		const prefix = loc ? `${loc} ` : '';
		lines.push(`- **${clean(f.title)}** (${prefix.trim() || 'docs'}): ${clean(f.problem)}`);
	}
}

process.stdout.write(lines.join('\n') + '\n');
