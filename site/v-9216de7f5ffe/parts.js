// Files of the site that are too large for its server: split-site.ps1 replaces them with parts and names them here.
const parts = {
  "_framework/dotnet.native.4jjabzdq48.wasm": {
    "type": "application/wasm",
    "parts": [
      "parts/9da764b1c741a562",
      "parts/100e64aced208d16",
      "parts/6d50bd8419920f7c",
      "parts/b9081bb9d3bd83e5"
    ]
  },
  "csharp/_framework/dotnet.native.qfkvov7gnd.wasm": {
    "type": "application/wasm",
    "parts": [
      "parts/a29b33d21ce25eab",
      "parts/e57715b35914aeeb",
      "parts/599f5e0671022e00",
      "parts/a7765d1df739bf77"
    ]
  },
  "ide.tar": {
    "type": "application/octet-stream",
    "parts": [
      "parts/f95f8660c0d9e7bd",
      "parts/f9a4acb42e602fda",
      "parts/fab24da36bc71166",
      "parts/6764a0265fe8f727"
    ]
  },
  "sdk.tar": {
    "type": "application/octet-stream",
    "parts": [
      "parts/154054c2c08ce76b",
      "parts/0c6135838b211702",
      "parts/3ccb4a84a234d8c4",
      "parts/cd70c99f93fc5f44",
      "parts/dbecca589bfc7ad8"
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
