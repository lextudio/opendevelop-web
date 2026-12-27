// Puts a finished site, made by OpenDevelop's stamp-site.ps1, into site/, which Cloudflare gets as it is, and its server.js beside it.
//
//   node update-site.mjs <folder of the finished site>
//
// The version folder (v-...) of the page before stays, for tabs that are still open. Older ones go.
import { existsSync } from 'node:fs';
import { cp, mkdir, readdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = join(dirname(fileURLToPath(import.meta.url)), 'site');
const mostFiles = 20_000, largestFile = 25 * 1024 * 1024; // Cloudflare's limits.

async function versionOf(folder) {
	const version = (await readFile(join(folder, 'index.html'), 'utf8')).match(/<base href="\/?(v-[0-9a-f]+)\/">/)?.[1];
	if (!version || !existsSync(join(folder, version)))
		throw new Error(`${folder} is not a finished site`);
	return version;
}

if (!process.argv[2])
	throw new Error('Which site? node update-site.mjs <folder>');
const source = resolve(process.argv[2]), version = await versionOf(source);
let count = 0;
for (const entry of await readdir(source, { recursive: true, withFileTypes: true })) {
	if (!entry.isFile())
		continue;
	count++;
	const path = join(entry.parentPath, entry.name);
	if ((await stat(path)).size > largestFile)
		throw new Error(`${path} is larger than 25 MiB: split-site.ps1 comes before stamp-site.ps1`);
}
// One rule for each version that is here. With one rule for /v-* a browser would keep the answer that a file is missing for a year, too.
const rule = /^\/v-\*\n((?:[ \t].*\n)+)/m, headers = await readFile(join(source, '_headers'), 'utf8');
if (!existsSync(join(source, 'server.js')))
	throw new Error('The site has no server.js');
if (!rule.test(headers))
	throw new Error('_headers has no rule for /v-*');

const before = existsSync(join(site, 'index.html')) ? await versionOf(site) : null;
const versions = [...new Set([version, before].filter(Boolean))];
if (before && before !== version)
	count += (await readdir(join(site, before), { recursive: true, withFileTypes: true })).filter(entry => entry.isFile()).length;
if (count > mostFiles)
	throw new Error(`${count} files are too many`);

// Everything is checked. From here on site/ changes.
await mkdir(site, { recursive: true });
for (const name of await readdir(site)) {
	if (name !== before)
		await rm(join(site, name), { recursive: true });
}
await cp(source, site, { recursive: true });
await rename(join(site, 'server.js'), join(site, '../server.js'));
await writeFile(join(site, '_headers'), headers.replace(rule, (_, lines) => versions.map(name => `/${name}/*\n${lines}`).join('\n')));
console.log(`site: page of ${version}, folders of ${versions.join(', ')}, ${count} files`);
