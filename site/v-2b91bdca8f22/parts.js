// Files of the site that are too large for its server: split-site.ps1 replaces them with parts and names them here.
const parts = {
  "_framework/dotnet.native.9wntaggzpb.wasm": {
    "type": "application/wasm",
    "parts": [
      "parts/5dad76fef5901786",
      "parts/ec4388cec4fde71f",
      "parts/3c63afc96926c779",
      "parts/e553460746fb48bb"
    ]
  },
  "csharp/_framework/dotnet.native.8blxalvat0.wasm": {
    "type": "application/wasm",
    "parts": [
      "parts/335197ca3b48221c",
      "parts/946418b13860fa66",
      "parts/060111759013488c",
      "parts/85af6c54e0262283"
    ]
  },
  "ide.tar": {
    "type": "application/octet-stream",
    "parts": [
      "parts/c1314f642a58392c",
      "parts/2a91e9839c0562bb",
      "parts/fbd9cfa50943a464",
      "parts/a1c1a8394749ee8d"
    ]
  },
  "sdk.tar": {
    "type": "application/octet-stream",
    "parts": [
      "parts/ce787fddab86ad92",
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
