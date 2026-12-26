# OpenDevelop for the web

The web version of [OpenDevelop](https://github.com/lextudio/OpenDevelop), a free IDE for .NET, ready to be put on a server. It runs in
Chrome and Edge, on the visitor's computer: the server only sends files.

This is a preview, and <https://ide.opendevelop.net> runs it. It is built from the source in
[`src/Main/Launchers/Browser`](https://github.com/lextudio/OpenDevelop/tree/master/src/Main/Launchers/Browser) of OpenDevelop.

Each [release](https://github.com/lextudio/opendevelop-web/releases) has the finished site as `opendevelop-web.tar.gz`. This repository has only
what puts it on Cloudflare.

## Deploy to Cloudflare

Fork this repository, and in `wrangler.jsonc` change `routes` to an address of yours or take it out. In Cloudflare's dashboard, create a Worker from the repository (Workers & Pages) with
these settings:

| Setting | Value |
|---|---|
| Worker name | `opendevelop-web`, as in `wrangler.jsonc` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

Each push then deploys what `site.json` names. From a computer, with Node 22 or later, `tar` and a Cloudflare account:

```
npm install
npx wrangler login
npm run deploy
```

Choose the final address before others use the site. A browser keeps a visitor's projects and settings for one address, so they do not move
to another one. The address is the `routes` entry in `wrangler.jsonc`.

Turn off for the address what changes files on the way, such as Rocket Loader and Email Address Obfuscation.

## Change the version

`site.json` names the releases and their SHA-256:

- `releases`: the releases whose files the server has. Keep the one before the newest, for tabs that are still open.
- `page`: the release that visitors get.

Deploy a new release in two steps, as a deployment does not reach every place at once: first add it to `releases` and deploy, then change `page` and
deploy again. To go back, change `page` to the release before.

## Other servers

Any server for static files will do, with HTTPS, if it follows the rules in the site's `_headers` file: the two `Cross-Origin` headers for all files, and
`Content-Encoding: zstd` for the files in `parts`, which are compressed already. Other servers do not read that file by themselves.

## Safety

Programs that run in the page can read the files that the browser keeps for this address. Run only code that you trust.

## License

MIT, see `LICENSE`. The licenses of everything in the site are in its folder `licenses`.
