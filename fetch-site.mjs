// Gets the sites that site.json names from this repository's releases, checks them, and puts them into dist/ for Cloudflare.
//
//   node fetch-site.mjs
//
// dist/ gets the page of the release in "page", and the version folders (v-...) of all in "releases". SITE_DOWNLOADS names another
// folder for the downloads; a file that is there already, with the right hash, is not downloaded again.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createReadStream, createWriteStream, existsSync } from 'node:fs';
import { cp, mkdir, readdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, 'dist'), downloads = process.env.SITE_DOWNLOADS ?? join(here, 'downloads');
const archive = 'opendevelop-web.tar.gz';
const mostFiles = 20_000, largestFile = 25 * 1024 * 1024; // Cloudflare's limits.

async function hashOf(path) {
	const hash = createHash('sha256');
	await pipeline(createReadStream(path), hash);
	return hash.digest('hex');
}

async function download(repository, { tag, sha256 }) {
	const file = join(downloads, `${tag}.tar.gz`);
	if (existsSync(file) && await hashOf(file) === sha256)
		return file;
	const address = `https://github.com/${repository}/releases/download/${tag}/${archive}`;
	for (let attempt = 1; ; attempt++) {
		try {
			const answer = await fetch(address);
			if (!answer.ok)
				throw new Error(`${address}: ${answer.status}`);
			await pipeline(Readable.fromWeb(answer.body), createWriteStream(`${file}.part`));
			const hash = await hashOf(`${file}.part`);
			if (hash !== sha256)
				throw new Error(`${address} has the hash ${hash}, and site.json says ${sha256}`);
			await rename(`${file}.part`, file);
			return file;
		} catch (error) {
			if (attempt === 3)
				throw error;
			console.log(`${error.message}. Trying again.`);
		}
	}
}

const { repository, page, releases } = JSON.parse(await readFile(join(here, 'site.json'), 'utf8'));
for (const { tag, sha256 } of releases) {
	if (!/^[\w.-]+$/.test(tag) || !/^[0-9a-f]{64}$/.test(sha256))
		throw new Error(`site.json: ${tag} needs a tag and a SHA-256 in lower case`);
}
if (!releases.some(release => release.tag === page))
	throw new Error(`site.json: the page's release ${page} is not in "releases"`);

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await mkdir(downloads, { recursive: true });
const versions = [];
let headers;
for (const release of releases) {
	const file = await download(repository, release), folder = join(dist, '.unpacked');
	await mkdir(folder);
	execFileSync('tar', ['-xzf', file, '-C', folder]);
	const version = (await readFile(join(folder, 'index.html'), 'utf8')).match(/<base href="(v-[0-9a-f]+)\/">/)?.[1];
	if (!version || !existsSync(join(folder, version)))
		throw new Error(`${release.tag} is not a finished site`);
	if (!versions.includes(version))
		await rename(join(folder, version), join(dist, version));
	versions.push(version);
	if (release.tag === page) {
		headers = await readFile(join(folder, '_headers'), 'utf8');
		for (const name of await readdir(folder)) {
			if (name !== '_headers' && name !== version)
				await cp(join(folder, name), join(dist, name), { recursive: true });
		}
	}
	await rm(folder, { recursive: true });
	console.log(`${release.tag}: ${version}${release.tag === page ? ', the page' : ''}`);
}

// One rule for each version that is here. With one rule for /v-* a browser would keep the answer that a file is missing for a year, too.
const rule = /^\/v-\*\n((?:[ \t].*\n)+)/m;
if (!rule.test(headers))
	throw new Error('_headers has no rule for /v-*');
await writeFile(join(dist, '_headers'), headers.replace(rule, (_, lines) => [...new Set(versions)].map(version => `/${version}/*\n${lines}`).join('\n')));

let count = 0;
for (const entry of await readdir(dist, { recursive: true, withFileTypes: true })) {
	if (!entry.isFile())
		continue;
	count++;
	const path = join(entry.parentPath, entry.name);
	if ((await stat(path)).size > largestFile)
		throw new Error(`${path} is larger than 25 MiB`);
}
if (count > mostFiles)
	throw new Error(`${count} files are too many: take an old release out of site.json`);
console.log(`dist: ${count} files`);
