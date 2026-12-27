// Files of the site that are too large for its server: split-site.ps1 replaces them with parts and names them here.
const parts = {
  "_framework/dotnet.native.cvhp5jzt4g.wasm": {
    "type": "application/wasm",
    "parts": [
      "parts/d5832bc19abff8d5",
      "parts/b16b76cb7ac319b3",
      "parts/27363a17775874a1",
      "parts/73312ccc1b674ed2"
    ]
  },
  "csharp/_framework/dotnet.native.p53q281si6.wasm": {
    "type": "application/wasm",
    "parts": [
      "parts/2084f892e7ad8b33",
      "parts/2335a951461d867e",
      "parts/066b818284878a19",
      "parts/57dc9c8ba58c97ea"
    ]
  },
  "ide.tar": {
    "type": "application/octet-stream",
    "parts": [
      "parts/72a76d1856b15ef4",
      "parts/7a7a603aade32fe2",
      "parts/56c5dce244fb9792",
      "parts/27aa27c41cc41a83"
    ]
  },
  "sdk.tar": {
    "type": "application/octet-stream",
    "parts": [
      "parts/27b2540144315c66",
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
