const rows = document.querySelector('tbody');
function show(name, passed, detail = '') {
	const row = rows.insertRow();
	row.insertCell().textContent = name;
	row.insertCell().textContent = passed ? 'passed' : 'FAILED';
	row.insertCell().textContent = detail;
	row.className = passed ? '' : 'failed';
}
async function check(name, test) {
	try { const detail = await test(); show(name, true, detail); } catch (error) { show(name, false, error.message); }
}
const need = (value, text) => { if (!value) throw new Error(text); };
await check('Page is isolated (shared memory)', () => { need(crossOriginIsolated, 'the Cross-Origin headers are missing'); new SharedArrayBuffer(8); });
await check('Compressed part arrives whole', async () => {
	const answer = await fetch('parts/0-0'), bytes = await answer.arrayBuffer();
	const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].map(b => b.toString(16).padStart(2, '0')).join('');
	need(hash === 'ca8334830acc380c5fb0cc1539246f813eff17af795ca4d8f032de489c4176bb', `${answer.status}, ${bytes.byteLength} bytes with another content`);
	return `${bytes.byteLength} bytes, ${answer.headers.get('content-encoding')}`;
});
await check('Version folder is kept by browsers', async () => {
	const value = (await fetch('parts/0-0')).headers.get('cache-control');
	need(value?.includes('immutable'), String(value));
	return value;
});
await check('Missing file is a 404', async () => { const { status } = await fetch('/no-such-file'); need(status === 404, String(status)); });
await check('WebGPU', async () => need(await navigator.gpu?.requestAdapter(), 'no adapter in this browser'));
await check('JSPI', () => need('Suspending' in WebAssembly, 'use a current Chrome or Edge'));
