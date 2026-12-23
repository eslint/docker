# ESLint Docker Language Plugin

A Dockerfile language plugin for [ESLint](https://eslint.org), providing:

- an ESLint-style **parser** for Dockerfiles (wrapping
  [dockerfile-ast](https://www.npmjs.com/package/dockerfile-ast), the parser
  behind Docker's official language server) that produces an ESTree-style
  syntax tree,
- an ESLint **language** implementation so rules can traverse that tree,
- **rules** inspired by [hadolint](https://github.com/hadolint/hadolint)
  checks and the
  [Dockerfile best practices](https://docs.docker.com/build/building/best-practices/),
  and
- a **recommended configuration**.

## Installation

```bash
npm install --save-dev eslint @eslint/docker
```

Requires Node.js `^20.19.0 || ^22.13.0 || >=24`. Tested with ESLint v10.

## Usage

Add the plugin to your `eslint.config.js`:

```js
import { defineConfig } from "eslint/config";
import docker from "@eslint/docker";

export default defineConfig([
	{
		// use the recommended rules for Dockerfiles and Containerfiles
		files: [
			"**/Dockerfile",
			"**/Dockerfile.*",
			"**/*.dockerfile",
			"**/Containerfile",
		],
		plugins: { docker },
		language: "docker/dockerfile",
		extends: ["docker/recommended"],
	},
]);
```

Or configure it manually:

```js
import { defineConfig } from "eslint/config";
import docker from "@eslint/docker";

export default defineConfig([
	{
		files: ["**/Dockerfile"],
		plugins: { docker },
		language: "docker/dockerfile",
		rules: {
			"docker/require-image-tag": "error",
			"docker/no-maintainer": "error",
		},
	},
]);
```

## Rules

Each rule mirrors a well-known hadolint check or Docker best practice. In the
Fixable column, ✅ means `eslint --fix` fixes the problem and 💡 means the
rule offers an editor suggestion instead.

| Rule                                                                             | hadolint      | Description                                                           | Fixable | Recommended |
| -------------------------------------------------------------------------------- | ------------- | --------------------------------------------------------------------- | ------- | ----------- |
| [`consistent-instruction-casing`](./docs/rules/consistent-instruction-casing.md) | —             | Instruction keywords should be uppercase                              | ✅      | error       |
| [`no-apt-get-upgrade`](./docs/rules/no-apt-get-upgrade.md)                       | DL3005        | Don't `apt-get upgrade`; update the base image instead                |         | error       |
| [`no-cd-in-run`](./docs/rules/no-cd-in-run.md)                                   | DL3003        | Use `WORKDIR` instead of `cd` in `RUN`                                | 💡      | error       |
| [`no-duplicate-instructions`](./docs/rules/no-duplicate-instructions.md)         | DL4003/DL4004 | Only one `CMD`, `ENTRYPOINT`, or `HEALTHCHECK` per stage takes effect |         | error       |
| [`no-maintainer`](./docs/rules/no-maintainer.md)                                 | DL4000        | `MAINTAINER` is deprecated; use a `maintainer` `LABEL`                | ✅      | error       |
| [`no-sudo`](./docs/rules/no-sudo.md)                                             | DL3004        | Don't use `sudo` in `RUN`; switch users with `USER`                   |         | error       |
| [`prefer-copy-over-add`](./docs/rules/prefer-copy-over-add.md)                   | DL3020        | Use `COPY` unless you need `ADD`'s URL or archive handling            | 💡      | error       |
| [`prefer-exec-form`](./docs/rules/prefer-exec-form.md)                           | DL3025        | Use the exec (JSON array) form for `CMD` and `ENTRYPOINT`             | ✅      | warn        |
| [`require-absolute-workdir`](./docs/rules/require-absolute-workdir.md)           | DL3000        | `WORKDIR` paths must be absolute                                      |         | error       |
| [`require-image-tag`](./docs/rules/require-image-tag.md)                         | DL3006/DL3007 | Pin base images to a tag or digest; never `latest`                    |         | error       |

Fixable rules only autofix when the rewrite is unambiguous — for example,
`prefer-exec-form` leaves commands that rely on shell features alone.

## Configuration comments

ESLint configuration comments work inside Dockerfiles. Note that Dockerfile
comments must start at the beginning of a line (a trailing `#` is part of
the instruction's arguments), so use `eslint-disable-next-line` rather than
`eslint-disable-line`:

```dockerfile
# eslint-disable-next-line docker/no-maintainer
MAINTAINER jane@example.com

# eslint-disable docker/require-image-tag
FROM node
# eslint-enable docker/require-image-tag

# eslint docker/no-sudo: "warn"
```

## Syntax tree

The tree format is documented in [docs/syntax-tree.md](https://github.com/eslint/docker/blob/main/docs/syntax-tree.md).
Nodes carry `start`/`end` character offsets instead of `range`/`loc`
properties; use `sourceCode.getRange(node)` and `sourceCode.getLoc(node)`.

The parser is also exported directly:

```js
import { parseDocker } from "@eslint/docker";

const { ast } = parseDocker("FROM node:20-alpine\n");
```

Parsing never fails: the underlying parser is error-tolerant, so malformed
input still produces a tree.

## Development

```bash
npm install
npm test          # unit + integration tests (Vitest)
npm run lint      # ESLint on the plugin's own sources
npm run fmt       # Prettier
npm run build     # compile TypeScript to dist/
```

Pre-commit hooks (via [yorkie](https://www.npmjs.com/package/yorkie) and
lint-staged) run Prettier and ESLint on staged files. Releases are managed
with [release-please](https://github.com/googleapis/release-please) through
GitHub Actions.

## License

Apache-2.0

<!-- NOTE: This section is autogenerated. Do not manually edit.-->
<!--sponsorsstart-->

## Sponsors

The following companies, organizations, and individuals support ESLint's ongoing maintenance and development. [Become a Sponsor](https://eslint.org/donate)
to get your logo on our READMEs and [website](https://eslint.org/sponsors).

<h3>Gold Sponsors</h3>
<p><a href="#"><img src="https://images.opencollective.com/vite-ecosystem-fund/logo.png" alt="Vite Ecosystem Fund" height="96"></a> <a href="https://qlty.sh/"><img src="https://images.opencollective.com/qltysh/33d157d/logo.png" alt="Qlty Software" height="96"></a> <a href="https://shopify.engineering/"><img src="https://avatars.githubusercontent.com/u/8085" alt="Shopify" height="96"></a> <a href="https://www.coderabbit.ai/?utm_source=cr_org&utm_medium=github"><img src="https://avatars.githubusercontent.com/u/132028505" alt="CodeRabbit" height="96"></a> <a href="https://automattic.com"><img src="https://avatars.githubusercontent.com/u/887802" alt="Automattic" height="96"></a></p><h3>Silver Sponsors</h3>
<p><a href="https://vite.dev/"><img src="https://images.opencollective.com/vite/d472863/logo.png" alt="Vite" height="64"></a> <a href="https://liftoff.io/"><img src="https://images.opencollective.com/liftoff/2d6c3b6/logo.png" alt="Liftoff" height="64"></a> <a href="https://stackblitz.com"><img src="https://avatars.githubusercontent.com/u/28635252" alt="StackBlitz" height="64"></a></p><h3>Bronze Sponsors</h3>
<p><a href="https://cybozu.co.jp/"><img src="https://images.opencollective.com/cybozu/933e46d/logo.png" alt="Cybozu" height="32"></a> <a href="https://opensource.sap.com"><img src="https://avatars.githubusercontent.com/u/2531208" alt="SAP" height="32"></a> <a href="https://discord.com"><img src="https://images.opencollective.com/discordapp/f9645d9/logo.png" alt="Discord" height="32"></a> <a href="https://www.gitbook.com"><img src="https://avatars.githubusercontent.com/u/7111340" alt="GitBook" height="32"></a> <a href="https://citadel-ai.com"><img src="https://avatars.githubusercontent.com/u/75781367" alt="Citadel AI" height="32"></a> <a href="https://www.testmuai.com"><img src="https://avatars.githubusercontent.com/u/171592363" alt="TestMu AI Open Source Office (Formerly LambdaTest)" height="32"></a> <a href="https://photon.codes"><img src="https://avatars.githubusercontent.com/u/230767697" alt="Photon" height="32"></a></p>
<h3>Technology Sponsors</h3>
Technology sponsors allow us to use their products and services for free as part of a contribution to the open source ecosystem and our work.
<p><a href="https://netlify.com"><img src="https://raw.githubusercontent.com/eslint/eslint.org/main/src/assets/images/techsponsors/netlify-icon.svg" alt="Netlify" height="32"></a> <a href="https://algolia.com"><img src="https://raw.githubusercontent.com/eslint/eslint.org/main/src/assets/images/techsponsors/algolia-icon.svg" alt="Algolia" height="32"></a> <a href="https://1password.com"><img src="https://raw.githubusercontent.com/eslint/eslint.org/main/src/assets/images/techsponsors/1password-icon.svg" alt="1Password" height="32"></a></p>
<!--sponsorsend-->
