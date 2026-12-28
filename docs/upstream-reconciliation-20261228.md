# Zopb upstream reconciliation

## Source baseline

- Zopb base: `fb3b73dbec35c35c1d858b3b708919eb4a59e3c2` (`package.json` version 0.85.0).
- Upstream snapshot on 2026-12-28: `openbot-hub/openbot@2bb2b6bc`. The latest tagged release found was `v0.96.9` (`60d3e8fa`).
- The repositories have independent Git histories. The upstream tag and branch are not a drop-in merge base for Zopb.

## Selected backport

Adapt the code-line caret memo and identity check from [upstream commit a33ff87c](https://github.com/openbot-hub/openbot/commit/a33ff87ca7355ed5bdea3ce50cebc78f51bdda94).
Keep the Zopb component, namespace, app identifiers, protocol and behavior. The regression test checks the caret
moves to the final line and disappears when streaming ends. Do not claim measured rendering speed without a benchmark.

The required upstream copyright and commercial-license notices remain in the license. This does not establish
permission to use or distribute this revision commercially. See the [upstream commercial terms](https://openbot.run/commercial-license).

## Deferred compatibility lanes

The historical database migrations shared by both revisions matched by blob identifiers: 105 account
migrations and four billing migrations. The upstream introduces further account, billing, app, host and
sign-in migrations. Existing Zopb databases must not be moved to these new schemas without migration fixtures,
a verified restore path, and a reviewed deployment plan. The older Zopb protocol and app identifiers remain unchanged.

The upstream progress-note pagination fix assumes state and methods that the Zopb base does not have.
Do not copy it without implementing and testing those dependencies. Keep wider provider handover, desktop
layout, mobile and protocol changes in separate reviewed branches. Retain the Windows fixes and pinned
dependencies until each replacement passes the relevant test lane.

## Dependency pull requests

- [PR 6](https://github.com/cvsz/zopb/pull/6): Ubuntu 24.04 pinned Docker base digest. Check both Linux
  container architectures and rebuild the release image from an approved artifact before merge.
- [PR 7](https://github.com/cvsz/zopb/pull/7): grouped dependency changes have failing Solid/Lucide/Storybook,
  Expo/React Native/widgets/Uniwind and Knip checks. Split changes by compatibility family. Regenerate
  article art when shader inputs change; verify the Worker build before its dependent tests. Do not count a
  missing Worker artifact as a separate demonstrated billing bug.

Normal main pushes and pull requests validate. Publish and deploy require explicit manual selection.
A green CI run is not independent human approval or evidence of a commercial license.

## Installation and mobile identity

The desktop release configuration targets the verified cvsz/zopb repository and keeps app.zopb.desktop.
Verify the installed GUID, signed release artifact, update feed and synthetic user profile before an upgrade.
The old and upstream mobile configurations specify different app IDs but share an EAS project identifier.
Verify project ownership, runtime fingerprints and channels before any OTA or store publication. No
upstream updater or EAS/OTA service is authorized for local acceptance.
