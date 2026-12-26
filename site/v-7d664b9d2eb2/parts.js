// Files of the site that are too large for its server: split-site.ps1 replaces them with parts and names them here.
const parts = {
  "_framework/dotnet.native.j0bqr6lubu.wasm": {
    "type": "application/wasm",
    "parts": [
      "parts/e8bca7b8a4ffe9a0",
      "parts/8e9d505c773fc8c4",
      "parts/6b8d453f6e119ee9",
      "parts/5211552efdc73c8d"
    ]
  },
  "csharp/_framework/dotnet.native.xv1nmsc6z5.wasm": {
    "type": "application/wasm",
    "parts": [
      "parts/55a4bafd17637037",
      "parts/c46d0dcded7e067c",
      "parts/8f992d3700b0ba5c",
      "parts/9e058d9633dd92e7"
    ]
  },
  "ide.tar": {
    "type": "application/octet-stream",
    "parts": [
      "parts/270f337666b55212",
      "parts/8651f388ade93c6f",
      "parts/f724334e61a20d81",
      "parts/fe0ae8e5785f7e0a"
    ]
  },
  "sdk.tar": {
    "type": "application/octet-stream",
    "parts": [
      "parts/154054c2c08ce76b",
      "parts/94b7ca1e92d364b1",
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
