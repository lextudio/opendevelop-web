// Runs git: every command, and every child that it starts, in a WebAssembly instance of its own over one file system.
// This file is a part of git's program in this package and has its license, the GPL 2.
import createInstance from './program.js';

const encoder = new TextEncoder(), decoder = new TextDecoder();
/** A child cannot use these of the file system that all share. */
const own = new Set(['.', '..', 'dev', 'proc', 'tmp']);

/**
 * @param program `program.wasm`, compiled: a WebAssembly.Module
 * @param request asks a server and waits for its answer: `open({ method, address, protocol, body })` gives the status, `read(bytes)` the number of
 * bytes that it has put there, 0 at the end and -1 when the connection broke off, and `reason()` a text about a status other than 200.
 * `address` is that of the repository with `/info/refs?service=...` or the name of the service, and `protocol` the header Git-Protocol or null.
 */
export function createGit(program, request) {
	const start = (environment = {}) => createInstance({
		noInitialRun: true,
		preRun: [({ ENV }) => {
			for (const name of Object.keys(ENV))
				delete ENV[name];
			Object.assign(ENV, environment);
		}],
		instantiateWasm: imports => new WebAssembly.Instance(program, imports),
		quit(_, e) { throw e; },
	});
	const { FS } = start();

	/** `ends` are the standard input, output and error: { read or write, columns if it is a terminal }, or null. */
	function run(args, environment, folder, ends) {
		const module = start(environment), files = module.FS;
		let devices = 0;
		module.makeDevice = ({ read, write, columns }) => {
			const path = `/dev/end${devices}`, device = files.makedev(70, devices++);
			files.registerDevice(device, {
				open(stream) {
					stream.seekable = false;
					if (columns)
						stream.tty = { columns, ops: { ioctl_tiocgwinsz: () => [24, columns] } };
				},
				close() { },
				read: (_, buffer, offset, length) => read?.(buffer, offset, length) ?? 0,
				write: (_, buffer, offset, length) => write?.(buffer, offset, length) ?? length,
			});
			files.mkdev(path, 0o666, device);
			return path;
		};
		ends.forEach((end, i) => {
			files.close(files.streams[i]);
			files.open(module.makeDevice(end ?? {}), i ? 1 : 0);
		});
		for (const name of FS.readdir('/')) {
			if (own.has(name))
				continue;
			files.mkdirTree('/' + name);
			files.mount(module.PROXYFS, { root: '/' + name, fs: FS }, '/' + name);
		}
		const say = text => {
			const bytes = encoder.encode(text);
			files.write(files.getStream(2), bytes, 0, bytes.length);
		};
		try {
			files.chdir(folder);
		} catch {
			say(`fatal: cannot change to '${folder}'\n`);
			return 128;
		}
		module.spawn = (command, variables, childFolder, numbers) => run(command.slice(1),
			Object.fromEntries(variables.map(text => [text.slice(0, text.indexOf('=')), text.slice(text.indexOf('=') + 1)])),
			childFolder.startsWith('/') ? childFolder : `${files.cwd()}/${childFolder}`,
			numbers.map((number, i) => {
				const stream = number < 0 ? null : files.getStream(number);
				return stream && {
					columns: stream.tty?.columns,
					...(i ? { write: (buffer, offset, length) => files.write(stream, buffer, offset, length) }
						: { read: (buffer, offset, length) => files.read(stream, buffer, offset, length) }),
				};
			}));
		module.connect = (address, service, isVersion2) => connect(request, address, service, isVersion2, say);
		try {
			return module.callMain([...args]) ?? 0;
		} catch (e) {
			if (e?.name === 'ExitStatus')
				return e.status;
			throw e;
		}
	}

	return {
		/** The file system of all commands, Emscripten's MEMFS. Its /tmp is not for them. */
		FS,
		/**
		 * Runs `git <args>` and gives its exit code.
		 * @param input the bytes of the standard input, if there are any
		 * @param write gets whether it is the standard error, and the bytes
		 * @param columns the width of the terminal, or nothing if it is none
		 */
		run({ args, folder, environment, input = new Uint8Array(), columns, write }) {
			const end = isError => ({ columns, write(buffer, offset, length) {
				write(isError, buffer.slice(offset, offset + length));
				return length;
			} });
			return run(args, { GIT_TEMPLATE_DIR: '', ...environment }, folder, [{ read(buffer, offset, length) {
				const part = input.subarray(0, length);
				buffer.set(part, offset);
				input = input.subarray(length);
				return part.length;
			} }, end(false), end(true)]);
		},
	};
}

/** One repository's service over HTTP, as git's "stateless RPC": what it has written is sent when it wants to read. */
function connect(request, address, service, isVersion2, say) {
	const base = `${address.replace(/\/+$/, '')}/`;
	const protocol = isVersion2 ? 'version=2' : null;
	if (request.open({ method: 'GET', address: `${base}info/refs?service=${service}`, protocol, body: null }) !== 200)
		return request.reason();

	let sent = [], isPosted = false, hasEnded = false;
	/** What git gets before the rest of the answer. */
	let first = new Uint8Array();
	const part = new Uint8Array(65536);
	const readFirst = length => {
		while (first.length < length) {
			const count = request.read(part);
			if (count <= 0)
				return false;
			first = join([first, part.subarray(0, count)]);
		}
		return true;
	};
	const lengthAt = at => parseInt(decoder.decode(first.subarray(at, at + 4)), 16);
	// "# service=..." is only for HTTP.
	if (!readFirst(5) || Number.isNaN(lengthAt(0)))
		return `${address} is not a repository of git`;
	if (first[4] === 35 && readFirst(lengthAt(0) + 4))
		first = first.slice(lengthAt(0) + 4);
	const hasVersion2 = readFirst(14) && decoder.decode(first.subarray(4, 13)) === 'version 2';

	/** With the older protocol git puts packets around everything. */
	function takeBody() {
		const all = join(sent), parts = [];
		sent = [];
		if (hasVersion2)
			return all;
		for (let at = 0; at < all.length;) {
			const length = parseInt(decoder.decode(all.subarray(at, at + 4)), 16);
			parts.push(all.subarray(at + 4, at + length));
			at += Math.max(length, 4);
		}
		return join(parts);
	}

	return {
		write(buffer, offset, length) {
			sent.push(buffer.slice(offset, offset + length));
			return length;
		},
		read(buffer, offset, length) {
			const body = sent.length > 0 ? takeBody() : sent;
			if (body.length > 0) { // Git may also have written no more than an end.
				isPosted = true;
				hasEnded = false;
				first = new Uint8Array();
				if (request.open({ method: 'POST', address: base + service, protocol, body }) !== 200) {
					say(`error: ${request.reason()}\n`);
					hasEnded = true;
				}
			}
			if (first.length === 0 && !hasEnded) {
				const count = request.read(buffer.subarray(offset, offset + length));
				if (count > 0)
					return count;
				hasEnded = true;
				if (count < 0)
					say('error: the connection broke off\n');
				else if (isPosted && hasVersion2)
					first = encoder.encode('0002'); // The end of an answer, which HTTP says in another way.
			}
			const count = Math.min(first.length, length);
			buffer.set(first.subarray(0, count), offset);
			first = first.subarray(count);
			return count;
		},
	};
}

function join(parts) {
	const all = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
	let at = 0;
	for (const part of parts) {
		all.set(part, at);
		at += part.length;
	}
	return all;
}
