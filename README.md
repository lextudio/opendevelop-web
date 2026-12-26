# OpenDevelop for the web

The web version of [OpenDevelop](https://github.com/lextudio/OpenDevelop), a free IDE for .NET, ready to be put on a server. It runs in
Chrome and Edge, on the visitor's computer: the server only sends files.

This is a preview, and <https://ide.opendevelop.net> runs it. It is built from the source in
[`src/Main/Launchers/Browser`](https://github.com/lextudio/OpenDevelop/tree/master/src/Main/Launchers/Browser) of OpenDevelop.

The finished site is in the folder `site`. Nothing is built here: the server gets the files as they are.

## Deploy to Cloudflare

Fork this repository, and in `wrangler.jsonc` change `routes` to an address of yours or take it out. In Cloudflare's dashboard, create a Worker from the repository (Workers & Pages) with
these settings:

| Setting | Value |
|---|---|
| Worker name | `opendevelop-web`, as in `wrangler.jsonc` |
| Build command | none |
| Deploy command | `npx wrangler deploy` |

Each push then deploys `site`. From a computer, with Node 22 or later and a Cloudflare account:

```
npm install
npx wrangler login
npm run deploy
```

Choose the final address before others use the site. A browser keeps a visitor's projects and settings for one address, so they do not move
to another one. The address is the `routes` entry in `wrangler.jsonc`.

Turn off for the address what changes files on the way, such as Rocket Loader and Email Address Obfuscation.

## Change the version

Build the site in a checkout of OpenDevelop, as the README of its browser launcher describes (`build-site.ps1`, `split-site.ps1`, `stamp-site.ps1`), and
put it here:

```
node update-site.mjs <OpenDevelop>/src/Main/Launchers/Browser/Page/out/wwwroot
```

Then commit and push. The files of the version before stay for tabs that are still open. To go back, revert the commit.

## Other servers

Any server for static files will do, with HTTPS, if it follows the rules in the site's `_headers` file: the two `Cross-Origin` headers for all files, and
`Content-Encoding: zstd` for the files in `parts`, which are compressed already. Other servers do not read that file by themselves.

## Safety

Programs that run in the page can read the files that the browser keeps for this address. Run only code that you trust.

## License

MIT, see `LICENSE`. The licenses of everything in the site are in its folder `licenses`.
