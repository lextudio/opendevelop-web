// Files of the site that are too large for its server: split-site.ps1 replaces them with parts and names them here.
const parts = {
  "_framework/dotnet.native.0e6r0j7lk0.wasm": {
    "type": "application/wasm",
    "parts": [
      "parts/ce74d007db558cf9",
      "parts/8d62b13d212100dc",
      "parts/1b2d655321cd9954",
      "parts/d1df0b002fe8e709"
    ]
  },
  "csharp/_framework/dotnet.native.6mlrsbo3ra.wasm": {
    "type": "application/wasm",
    "parts": [
      "parts/1f2a0c6dedff635c",
      "parts/63fbdfb18b1ddc53",
      "parts/3d9dd5eb04a84403",
      "parts/568aded616bf4b61"
    ]
  },
  "ide.tar": {
    "type": "application/octet-stream",
    "parts": [
      "parts/535b38dd4d90b540",
      "parts/8c20c5fd42cda7de",
      "parts/665c14e6c1350e95",
      "parts/1f35be2e979d505e"
    ]
  },
  "sdk.tar": {
    "type": "application/octet-stream",
    "parts": [
      "parts/154054c2c08ce76b",
      "parts/37d7d311c2b040ce",
      "parts/3ccb4a84a234d8c4",
      "parts/cd70c99f93fc5f44",
      "parts/e001db9bfe4592f5"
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
