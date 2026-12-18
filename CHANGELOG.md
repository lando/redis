## {{ UNRELEASED_VERSION }} - [{{ UNRELEASED_DATE }}]({{ UNRELEASED_LINK }})

## v1.4.0 - [December 18, 2026](https://github.com/lando/redis/releases/tag/v1.4.0)

* Added Redis `8.12`, `8.10`, `8.8`, and `6.2` to supported versions
* Stopped treating `6` and `7` as legacy (`redis:6` tracks 6.2 LTS, `redis:7` tracks 7.4)
* Marked Redis `8.0`, `8.4`, and `8.6` as legacy

## v1.3.0 - [March 24, 2026](https://github.com/lando/redis/releases/tag/v1.3.0)

* Added support for Redis 8.x (`8`, `8.6`, `8.4`, `8.2`, `8.0`)
* Added support for Redis `7.4` and `7.2`
* Changed default version from `5` to `7.4`
* Marked legacy versions: `7`, `7.0`, `6`, `6.0`, `5`, `5.0`, `4`, `4.0`, `2.8`
* Updated `vite` to v5.4.21 [#51](https://github.com/lando/redis/pull/51)
* Updated `mdast-util-to-hast` to v13.2.1 [#52](https://github.com/lando/redis/pull/52)
* Updated `lodash-es` to v4.17.23 [#53](https://github.com/lando/redis/pull/53)
* Updated `lodash` to v4.17.23 [#54](https://github.com/lando/redis/pull/54)
* Updated `@lando/leia` to v1.0.0-beta.4 [#56](https://github.com/lando/redis/pull/56)

## v1.2.3 - [December 6, 2024](https://github.com/lando/redis/releases/tag/v1.2.3)

* Updated the version index.md to get Docuverse page to build correctly.

## v1.2.2 - [December 4, 2024](https://github.com/lando/redis/releases/tag/v1.2.2)

* Updated to [@lando/vitepress-theme-default-plus@v1.1.0-beta.24](https://github.com/lando/vitepress-theme-default-plus/releases/tag/v1.1.0-beta.24).

## v1.2.1 - [November 4, 2024](https://github.com/lando/redis/releases/tag/v1.2.1)

* Updated to [@lando/vitepress-theme-default-plus@v1.1.0-beta.18](https://github.com/lando/vitepress-theme-default-plus/releases/tag/v1.1.0-beta.18).

## v1.1.0 - [March 8, 2024](https://github.com/lando/redis/releases/tag/v1.1.0)
  * Updated to latest database services.

## v1.0.0 - [December 7, 2023](https://github.com/lando/redis/releases/tag/v1.0.0)
    * Dialed fully for `lando update`

## v0.11.0 - [November 21, 2023](https://github.com/lando/redis/releases/tag/v0.11.0)
* Refactored directory structure. Updated to node 18. Isolated plugin testing. [#30](https://github.com/lando/redis/pull/30)

## v0.10.0 - [July 3, 2023](https://github.com/lando/redis/releases/tag/v0.10.0)
* Removed bundle-dependencies and version-bump-prompt from plugin.
* Updated package to use prepare-release-action.
* Updated documentation to reflect new release process.

## v0.9.0 - [May 26, 2023](https://github.com/lando/redis/releases/tag/v0.9.0)
* Added password configuration for the default user. [PR #20](https://github.com/lando/redis/pull/20)

## v0.8.0 - [April 6, 2023](https://github.com/lando/redis/releases/tag/v0.8.0)
* Added Redis 7.x compatibility. [#12](https://github.com/lando/redis/issues/12)
* Updated Node version on default .lando.yml and docs. [PR #14](https://github.com/lando/redis/pull/14)
* Dependabot json5 bump. [PR #13](https://github.com/lando/redis/pull/13)

## v0.7.0 - [December 12, 2022](https://github.com/lando/redis/releases/tag/v0.7.0)
* Added bundle-dependencies to release process.
* Fixed bug in plugin dogfooding test.

## v0.6.0 - [September 7, 2022](https://github.com/lando/redis/releases/tag/v0.6.0)

* HYPERDRIVED

## v0.5.0 - [January 6, 2022](https://github.com/lando/redis/releases/tag/v0.5.0)

Lando is **free** and **open source** software that relies on contributions from developers like you! If you like Lando then help us spend more time making, updating and supporting it by [contributing](https://github.com/sponsors/lando).

* Initial Release
