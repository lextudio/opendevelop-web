// Files of the site that are too large for its server: split-site.ps1 replaces them with parts and names them here.
const parts = {
  "_framework/dotnet.native.ohtm6pfefs.wasm": {
    "type": "application/wasm",
    "parts": [
      "parts/201b8edd4689f563",
      "parts/b8446bcfa51d69d7",
      "parts/b52b5a5c0a907f96",
      "parts/3656771fbfeec199"
    ]
  },
  "csharp/_framework/dotnet.native.tlrzpjsmu2.wasm": {
    "type": "application/wasm",
    "parts": [
      "parts/acea8db88de6c65a",
      "parts/4a11d21d499e6cf3",
      "parts/a021f8158df20c25",
      "parts/950c215710cbc4cb"
    ]
  },
  "ide.tar": {
    "type": "application/octet-stream",
    "parts": [
      "parts/8f84485740037a98",
      "parts/aa0f06ec15914e4a",
      "parts/3d58a9a00ae1fc04",
      "parts/85ee4719d38611f3"
    ]
  },
  "sdk.tar": {
    "type": "application/octet-stream",
    "parts": [
      "parts/406ebaca31fb0210",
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
