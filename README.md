# OpenDevelop for the web

The web version of [OpenDevelop](https://github.com/lextudio/OpenDevelop), a free IDE for .NET, ready to be put on a server. It runs in
Chrome and Edge, on the visitor's computer: the server only sends files, and passes Git's requests on to GitHub.

This is a preview, and <https://ide.opendevelop.net> runs it. It is built from the source in
[`src/Main/Launchers/Browser`](https://github.com/lextudio/OpenDevelop/tree/master/src/Main/Launchers/Browser) of OpenDevelop.

The finished site is in the folder `site`, and `server.js` is the Worker beside it. Nothing is built here: the server gets the files as they are.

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

## Sign-in at GitHub

`/open/<owner>/<repository>` opens a repository of GitHub. This site passes Git's requests on only for visitors who have signed in at GitHub, with a GitHub App. Without an app, a copy of this site
passes them on for everybody, and only public repositories can be read. To set one up:

1. [Register a GitHub App](https://github.com/settings/apps/new) with the redirect URI `https://<your address>/github/signed-in` and the repository permission
   "Contents: Read and write", to be installed on any account. Keep the expiration of user tokens on, and turn its webhook off.
2. Put its client ID and the last part of its public address into `wrangler.jsonc`, as `GITHUB_APP_ID` and `GITHUB_APP_NAME`.
3. In Cloudflare's dashboard, add the secret `GITHUB_APP_SECRET` with a client secret of the app to the Worker.

The Worker stores nothing: the visitor's token is only in the memory of their page. Cloudflare's logs of it are off in `wrangler.jsonc`, as they would have the names of
private repositories.

## Change the version

Build the site in a checkout of OpenDevelop, as the README of its browser launcher describes (`build-site.ps1`, `split-site.ps1`, `stamp-site.ps1`), and
put it here:

```
node update-site.mjs <OpenDevelop>/src/Main/Launchers/Browser/Page/out/wwwroot
```

Then commit and push. The files of the version before stay for tabs that are still open. To go back, revert the commit.

## Other servers

Any server for static files will do, without Git and `/open`, for which `server.js` has to run, with HTTPS, if it follows the rules in the site's `_headers` file: the two `Cross-Origin` headers for all files, and
`Content-Encoding: zstd` for the files in `parts`, which are compressed already. Other servers do not read that file by themselves.

## Safety

Programs that run in the page can read the files that the browser keeps for this address. Run only code that you trust.

## License

MIT, see `LICENSE`. The licenses of everything in the site are in its folder `licenses`.
