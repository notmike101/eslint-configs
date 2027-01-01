# ESLint Configurations

General-purpose ESLint flat configurations for JavaScript, TypeScript, and JSDoc projects. The root workspace is private. The three config packages are available on npm under `@notmike101` and can also be installed from GitHub Actions archives, local tarballs, or workspace dependencies.

## Packages

| Package | Purpose |
| --- | --- |
| `@notmike101/eslint-config-js` | JavaScript rules |
| `@notmike101/eslint-config-ts` | TypeScript rules with project-service parsing |
| `@notmike101/eslint-config-jsdoc` | JSDoc rules; also exports `/required` and `/syntax` |

The workspace and packed-consumer checks use ESLint 10.17.0. Workspace maintenance and the JS/TS presets require Node.js `^22.13.0 || >=24`; the JSDoc preset supports Node.js `^20.19.0 || ^22.13.0 || >=24`. CI uses Node.js 24 and pnpm 10.28.2. Check each package's peer dependencies for the supported versions.

### Upgrading from the ESLint 9 releases

These are major releases of the presets because ESLint 10 and the newer plugin versions change the minimum runtime and some rule names. Install the versions in the examples below.

- The maintained [eslint-plugin-import-x](https://github.com/un-ts/eslint-plugin-import-x) replaces eslint-plugin-import. Existing `import/` rule IDs still work because the flat config registers the fork under that alias. Its default resolver supports package exports; custom resolver settings use the upstream `import-x/` keys. Do not register a second plugin under the same alias.
- [Unicorn 81](https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v81.0.2/docs/deleted-and-deprecated-rules.md) removed or renamed several rules. Replace `unicorn/no-array-for-each` with `unicorn/no-for-each`, `unicorn/no-array-push-push` with `unicorn/prefer-single-call` (also checks other safely mergeable calls), and `unicorn/prefer-dom-node-dataset` with `unicorn/dom-node-dataset`. The removed `unicorn/better-regex` is replaced by targeted warning-level [regexp plugin rules](https://ota-meshi.github.io/eslint-plugin-regexp/rules/) for character classes, shorthands and quantifiers; diagnostics and autofixes are not identical. These checks report but do not rewrite directly inspected regular expression source or `.toString()` values.
- [Stylistic 6](https://eslint.style/rules/list-style) uses `@stylistic/list-style` for spacing and line breaks inside lists, including the deprecated `object-curly-newline` behavior. The preset inherits the new rule and avoids enabling both.
- TypeScript is still at 6.0.3 because [typescript-eslint 8.79.0](https://unpkg.com/typescript-eslint@8.79.0/package.json) supports TypeScript below 6.1, not the current TypeScript 7.1.2. Do not install unsupported TypeScript majors.

## Install Individual Packages with npm

### Install from the npm registry

Run the command for the config you need. These commands use the same peer versions checked with the archives below.

```sh
# JavaScript
npm install --save-dev @notmike101/eslint-config-js eslint@10.17.0 @eslint/js@10.0.1 @stylistic/eslint-plugin@6.1.2 eslint-plugin-import-x@4.20.5 eslint-plugin-regexp@3.3.3 eslint-plugin-sort-class-members@1.22.1 eslint-plugin-unicorn@81.0.2 globals@17.15.1

# TypeScript
npm install --save-dev @notmike101/eslint-config-ts eslint@10.17.0 @eslint/js@10.0.1 @stylistic/eslint-plugin@6.1.2 eslint-plugin-import-x@4.20.5 eslint-plugin-regexp@3.3.3 eslint-plugin-sort-class-members@1.22.1 eslint-plugin-unicorn@81.0.2 globals@17.15.1 typescript-eslint@8.79.0 typescript@6.0.3

# JSDoc
npm install --save-dev @notmike101/eslint-config-jsdoc eslint@10.17.0 eslint-plugin-jsdoc@65.12.1
```

### Download from GitHub

The `CI and package archives` workflow in `.github/workflows/ci.yml` validates pushes, pull requests, and manual runs using Node.js 24 and pnpm 10.28.2. After validation succeeds on the default branch, it uploads three separate artifacts: `eslint-config-js`, `eslint-config-ts`, and `eslint-config-jsdoc`. Pull requests and other branches validate without producing distribution artifacts. npm releases are manual.

1. Open this repository's **Actions** tab while signed in with repository access.
2. Select a successful **CI and package archives** run on the default branch.
3. Download only the desired artifact from the run's **Artifacts** section.
4. Extract the downloaded ZIP and put its `.tgz` file in your consumer project's `vendor/eslint-configs/` directory. Install the `.tgz`, not the ZIP.

Alternatively, with an authenticated GitHub CLI, run this from your consumer directory, replacing `RUN_ID` with the selected default-branch workflow run's numeric ID:

```sh
gh run download RUN_ID --repo notmike101/eslint-configs --name eslint-config-js --dir vendor/eslint-configs
```

Use `--name eslint-config-ts` or `--name eslint-config-jsdoc` for the other configurations. The CLI extracts the artifact ZIP automatically. No registry token or `.npmrc` registry configuration is needed.

Artifacts expire after 90 days, or sooner if their run is deleted. Keep the chosen `.tgz` files in the consumer repository alongside `package.json` and `package-lock.json`: npm records local archive paths, so fresh checkouts and `npm ci` need those files. A new successful default-branch run creates fresh artifacts; install the new archive explicitly when updating a configuration. Archive versions come from package manifests, so different commits can produce different contents with the same filename.

### Install the downloaded archive

Run only the command for the configuration you need, using the actual downloaded filename if its version differs:

```sh
# JavaScript
npm install --save-dev ./vendor/eslint-configs/notmike101-eslint-config-js-5.0.0.tgz eslint@10.17.0 @eslint/js@10.0.1 @stylistic/eslint-plugin@6.1.2 eslint-plugin-import-x@4.20.5 eslint-plugin-regexp@3.3.3 eslint-plugin-sort-class-members@1.22.1 eslint-plugin-unicorn@81.0.2 globals@17.15.1

# TypeScript
npm install --save-dev ./vendor/eslint-configs/notmike101-eslint-config-ts-5.0.0.tgz eslint@10.17.0 @eslint/js@10.0.1 @stylistic/eslint-plugin@6.1.2 eslint-plugin-import-x@4.20.5 eslint-plugin-regexp@3.3.3 eslint-plugin-sort-class-members@1.22.1 eslint-plugin-unicorn@81.0.2 globals@17.15.1 typescript-eslint@8.79.0 typescript@6.0.3

# JSDoc
npm install --save-dev ./vendor/eslint-configs/notmike101-eslint-config-jsdoc-2.0.0.tgz eslint@10.17.0 eslint-plugin-jsdoc@65.12.1
```

These examples use the peer versions checked by the packed-consumer workflow on Node.js 24. npm fetches third-party peers from its registry, and the configuration package comes from the downloaded archive. TypeScript also needs a project `tsconfig.json`. Imports keep their normal package names, and JSDoc also exports `/required` and `/syntax`.

`npm install github:notmike101/eslint-configs` installs the monorepo root, not one of its configuration packages. GitHub Actions download URLs require authentication and return artifact ZIPs, so they are not direct npm tarball URLs.

## Local Consumption

### Packed tarballs

Install workspace dependencies, then pack the desired config from the repository root. Packing creates a local archive; it does not publish anything.

```sh
pnpm install
pnpm --dir packages/eslint-config-js pack --pack-destination ../../tarballs
```

For example, if your consumer project is a sibling of `eslint-configs`, install the generated JavaScript archive and its peers from the consumer directory:

```sh
pnpm add -D ../eslint-configs/tarballs/notmike101-eslint-config-js-5.0.0.tgz eslint@10.17.0 @eslint/js@10.0.1 globals@17.15.1 @stylistic/eslint-plugin@6.1.2 eslint-plugin-import-x@4.20.5 eslint-plugin-regexp@3.3.3 eslint-plugin-sort-class-members@1.22.1 eslint-plugin-unicorn@81.0.2
```

Use the actual archive path printed by `pnpm pack` if the location or package version differs. Repeat the pack step for any other config you need, and install its declared peers. TypeScript consumers also need `typescript` and a project `tsconfig.json` for project-service parsing. Repack and reinstall the archive after changing a config.

### Workspace consumers

If the consumer and these config packages belong to the same pnpm workspace, declare a workspace dependency in the consumer's `package.json`:

```json
{
  "devDependencies": {
    "@notmike101/eslint-config-js": "workspace:*"
  }
}
```

Include both the consumer and config package directories in that workspace's `pnpm-workspace.yaml`, install the same peers shown above in the consumer, and run `pnpm install` from the workspace root. The `workspace:*` dependency requires a local package and will not fall back to a registry config.

### ESLint entrypoint

Create `eslint.config.mjs` in the consumer:

```js
import config from '@notmike101/eslint-config-js';

export default config;
```

Use the TypeScript or JSDoc package name for the corresponding config. JSDoc's alternative entrypoints are `@notmike101/eslint-config-jsdoc/required` and `@notmike101/eslint-config-jsdoc/syntax`. Run linting in the consumer with:

```sh
pnpm exec eslint .
```

The examples under `fixtures/` show consumer configurations and representative source files for all three packages.

### JSDoc object types

To combine the JavaScript and JSDoc presets, install both packages and their peers, then export both arrays from `eslint.config.mjs`.

```js
import js from '@notmike101/eslint-config-js';
import jsdoc from '@notmike101/eslint-config-jsdoc';

export default [...js, ...jsdoc];
```

The default JSDoc preset and `/syntax` warn once per comment block containing an undeclared bare `object` or `Object` type. A named `@typedef {object} Name` with explicitly typed `@property` declarations is already a declared shape and is accepted. Warnings still cover nested types such as `Array<object>` and `Object|string`. `--fix` leaves those types for you to replace with an accurate annotation. `--max-warnings 0` makes the warning fail lint in CI.

For example, replace `@param {object} user` with `@param {{name: string}} user` or a named typedef such as `@param {User} user`. Dictionaries such as `Object<string, User>` and `Object.<string, User>` are accepted. [JSDoc syntax rule](https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/no-restricted-syntax.md)

## Authoring

- Config packages live under `packages/`.
- JavaScript and TypeScript rules are authored under `internal/config-fragments/`; regenerate their committed `packages/*/index.js` entrypoints with `pnpm run generate`.
- JSDoc entrypoints are hand-authored.
- Preserve existing rule behavior unless a rule change is explicitly requested.

## Validation

From the repository root after `pnpm install`, run the full local compatibility workflow:

```sh
pnpm run ci
```

Individual commands:

```sh
pnpm run generate          # Rewrite generated JS and TS entrypoints
pnpm run generate:check    # Check generated entrypoints are current
pnpm run validate:imports  # Smoke-test package imports
pnpm run test:fixtures     # Check valid and invalid consumer fixtures
pnpm run pack:check        # Install tarballs in temporary consumers and lint fixtures
```

`ci` runs the four check commands, not the generator. Fixture tests exercise workspace consumers; `pack:check` exercises actual packed archives and their peers. Packed checks require valid fixtures to pass and invalid fixtures to exit with lint violations from the expected rules; parser/configuration crashes are failures, not successful rejections. Packed checks require access to the third-party dependency registry or a suitable local cache. There is no publishing, release, changeset, or Git-history validation step.

## Rule Changes

Describe the rule to change, the affected configurations, and the reason for the change. Update the relevant authoring source, generated entrypoints when applicable, and consumer fixtures together.
