// Files of the site that are too large for its server: split-site.ps1 replaces them with parts and names them here.
const parts = {
  "_framework/dotnet.native.7wf4gif60l.wasm": {
    "type": "application/wasm",
    "parts": [
      "parts/3a8f97b2600f5f01",
      "parts/1cc7937c06d46a5d",
      "parts/3eedea2fa52b637c",
      "parts/a2a64eeb165569fe"
    ]
  },
  "csharp/_framework/dotnet.native.pkldf5haga.wasm": {
    "type": "application/wasm",
    "parts": [
      "parts/55a4bafd17637037",
      "parts/c46d0dcded7e067c",
      "parts/5a6401b768607044",
      "parts/e3a105de7f96dda1"
    ]
  },
  "ide.tar": {
    "type": "application/octet-stream",
    "parts": [
      "parts/d290b7f1a4d9fd5d",
      "parts/f1a1e26ab687b447",
      "parts/684d13d8ad3dcbaa",
      "parts/b48a925c77ac1316"
    ]
  },
  "sdk.tar": {
    "type": "application/octet-stream",
    "parts": [
      "parts/5dbb399af6db11b4",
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
