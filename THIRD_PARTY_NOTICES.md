# Third-party notices

The [MIT License](LICENSE) in this repository applies only to original project contributions. The software listed here retains its own licenses and terms. This source distribution contains test code and documentation. ParaBank, npm packages, browsers and development tools are obtained separately.

## Application under test

[ParaBank](https://github.com/parasoft/parabank) is developed by Parasoft and the ParaBank contributors. The upstream source is published under Apache-2.0. This independent testing project runs the [ParaBank container image](https://hub.docker.com/r/parasoft/parabank) separately. Refer to the upstream distribution for notices covering the image and its bundled components.

## npm development dependencies

Versions and license identifiers follow [the lockfile](parabank/package-lock.json). [The manifest](parabank/package.json) lists the three direct dependencies.

| Package | Role | Locked version | License | Upstream |
| --- | --- | --- | --- | --- |
| `@playwright/test` | Direct | 1.66.0 | Apache-2.0 | [Playwright](https://github.com/microsoft/playwright/blob/main/LICENSE) |
| `@types/node` | Direct | 26.6.12 | MIT | [DefinitelyTyped](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/master/LICENSE) |
| `typescript` | Direct | 7.0.2 | Apache-2.0 | [TypeScript](https://github.com/microsoft/TypeScript/blob/main/LICENSE.txt) |
| `playwright` | Transitive | 1.66.0 | Apache-2.0 | [Playwright](https://github.com/microsoft/playwright/blob/main/LICENSE) |
| `playwright-core` | Transitive | 1.66.0 | Apache-2.0 | [Playwright](https://github.com/microsoft/playwright/blob/main/LICENSE) |
| `undici-types` | Transitive | 8.9.0 | MIT | [Undici](https://github.com/nodejs/undici/blob/main/LICENSE) |

The lockfile also records 20 optional TypeScript platform packages. Each name consists of the prefix `@typescript/typescript-` followed by one of the suffixes below. All 20 are locked to `7.0.2` with license identifier `Apache-2.0`.

| Platform | Package suffixes |
| --- | --- |
| AIX | `aix-ppc64` |
| macOS | `darwin-arm64`, `darwin-x64` |
| FreeBSD | `freebsd-arm64`, `freebsd-x64` |
| Linux | `linux-arm`, `linux-arm64`, `linux-loong64`, `linux-mips64el`, `linux-ppc64`, `linux-riscv64`, `linux-s390x`, `linux-x64` |
| NetBSD | `netbsd-arm64`, `netbsd-x64` |
| OpenBSD | `openbsd-arm64`, `openbsd-x64` |
| illumos/Solaris | `sunos-x64` |
| Windows | `win32-arm64`, `win32-x64` |

## Separately installed development tools

| Tool | Where to find its license or terms |
| --- | --- |
| Node.js and npm CLI | [Node.js license and bundled notices](https://github.com/nodejs/node/blob/main/LICENSE) and [npm CLI license and notices](https://github.com/npm/cli/blob/latest/LICENSE). |
| Chromium | [Chromium license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE). See the notices for the [browser build installed by Playwright](https://playwright.dev/docs/browsers). |
| Git | [Git project and licensing information](https://git-scm.com/about). |
| Windows, Windows PowerShell and WSL 2 | Consult Microsoft's terms for the installed Windows distribution. The [WSL source license](https://github.com/microsoft/WSL/blob/master/LICENSE) covers the upstream WSL source. |
| Visual Studio Code | [Microsoft's Visual Studio Code distribution license](https://code.visualstudio.com/license), which also links to the source license. |
| Docker Desktop and Docker Compose | [Docker Desktop terms](https://docs.docker.com/subscription-billing/desktop-license/) and [Docker Compose source license](https://github.com/docker/compose/blob/main/LICENSE). |
| Codex | Optional AI assistance. See the [Codex project](https://github.com/openai/codex) and the terms for the service used. |

Review the applicable license and notice files before adding any copied source, binary, image, logo, screenshot or API export to the public distribution.
