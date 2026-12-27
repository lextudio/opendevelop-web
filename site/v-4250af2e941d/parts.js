// Files of the site that are too large for its server: split-site.ps1 replaces them with parts and names them here.
const parts = {
  "_framework/dotnet.native.mojj8cfk64.wasm": {
    "type": "application/wasm",
    "parts": [
      "parts/f3a046b3e0aefc93",
      "parts/aa12bfacd4234868",
      "parts/f842d14e1433934c",
      "parts/1f58f73d5c01473e"
    ]
  },
  "csharp/_framework/dotnet.native.64jtg7rwwj.wasm": {
    "type": "application/wasm",
    "parts": [
      "parts/1920c823997c9da8",
      "parts/bb1cc5da7e476ec9",
      "parts/8b1667dc36132866",
      "parts/908bf7978ff7b620"
    ]
  },
  "ide.tar": {
    "type": "application/octet-stream",
    "parts": [
      "parts/b61e677a992bee95",
      "parts/9fbc2bb019667805",
      "parts/68f186d5cd0a97dc",
      "parts/8d616ab299186875"
    ]
  },
  "sdk.tar": {
    "type": "application/octet-stream",
    "parts": [
      "parts/b74de40d1445b87c",
      "parts/d13ec4ff6f267b8a",
      "parts/0ed0d27b340c3075",
      "parts/fd63c63542f8ec96"
    ]
  }
};

/**
 * Fetches a file of the site, in one piece or in parts.
 * @param name relative to this file
 * @param signal ends the download
 */
export async function fetchFile(name, signal) {
	const file = parts[name];
	if (!file)
		return fetch(new URL(name, import.meta.url), { signal });
	const responses = await Promise.all(file.parts.map(part => fetch(new URL(part, import.meta.url), { signal })));
	const failed = responses.find(response => !response.ok);
	if (failed)
		return failed;
	const { readable, writable } = new TransformStream();
	join(responses, writable).catch(() => {}); // Who reads gets the error.
	return new Response(readable, { headers: { 'Content-Type': file.type } });
}

async function join(responses, writable) {
	for (const response of responses)
		await response.body.pipeTo(writable, { preventClose: true });
	await writable.close();
}

/** For dotnet.withResourceLoader: nothing for a file that is in one piece, which .NET then fetches itself. */
export function resourceLoader(type, name, address) {
	const file = Object.keys(parts).find(file => new URL(file, import.meta.url).href === address);
	return file && fetchFile(file);
}
