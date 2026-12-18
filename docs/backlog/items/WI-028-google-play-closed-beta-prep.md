---
id: WI-028
title: Prepare the repository for a Google Play closed beta
type: chore
status: review
branch: claude/project-thread-4ownng
created: 2026-12-18
updated: 2026-12-18
related: [ADR-0003]
epic:
children: []
---

## Proposal (rationale)

Antoine has an approved Google Play developer account and wants to start a closed beta. SPEC NFR-15
kept Play as "optional later", and the repository cannot feed Play today: the release workflow
builds only an APK while Play takes an Android App Bundle, there is no privacy policy page for the
listing's required URL, and there is no store listing text in any language.

## Decision

`accepted` — 2026-12-18, Antoine, by answering "yes" to opening a pull request that adds the AAB
build, a privacy policy page and store listing text in all five languages. This changes SPEC
NFR-15 from "GitHub Releases only" to GitHub Releases and Google Play.

## Plan

### Requirements

- The release workflow builds a signed `zapper-X.Y.Z.aab` next to the APK, from the same signing
  key, and fails if the bundle is missing, unsigned or signed by a different certificate than the
  APK. The bundle goes into the run's artifact, not onto the GitHub Release page (users install the
  APK; the bundle is only for Play).
- `site/privacy.html` states what Zapper stores and sends, matching the code: no account, no
  analytics, no crash reporting, network traffic only to TVs on the local network, pairing secrets
  encrypted with an Android Keystore key, no backup. The site footer links to it.
- Store listing text (title, short and full description) in English, French, Spanish, German and
  Polish, in the `fastlane/metadata/android/<locale>/` layout that F-Droid also reads.
- A gate refuses listing text over Play's limits (title 30, short description 80, full description
  4000 characters) and a language missing a file.
- `docs/releasing.md` says how to upload the bundle to Play; SPEC NFR-15 and `.ai/session.md` say
  Zapper ships on Play as well.

### Impacts

- `.github/workflows/release.yml`, `site/`, `fastlane/metadata/`, `scripts/`, `.ai/gates.toml`,
  `docs/releasing.md`, `docs/SPEC.md`, `.ai/session.md`, `CHANGELOG.md`.
- No app code changes. ADR-0003 holds: Play distribution adds no dependency to the app.

### Approach

- `bundleRelease` reuses the existing signing config, so the bundle is signed with the release key.
  For Play App Signing, Antoine uploads that same key as the app signing key, so Play and GitHub
  installs update each other, and registers it as the upload key too, so the bundle CI builds is
  the one Play accepts. A separate upload key would mean a second signing secret in CI.
- Publishing to Play stays manual (upload in Play Console). Automating uploads needs a Play service
  account secret and is not needed for a beta.
- The privacy page is a plain HTML page reusing the site's stylesheet, English only like the rest
  of the site.

### Acceptance criteria / tests

- `release.yml` is valid YAML and its new step checks the bundle's signature and compares its
  certificate with the APK's.
- `node scripts/check-store-listing.mjs --self-test` proves the gate fails on an over-long field and
  a missing file and passes on good input; `node scripts/check-store-listing.mjs` passes on the
  repository.
- `site/privacy.html` exists, uses only icons the sprite has, and the footer links to it.
- `node .ai/rungs.mjs check` passes.

### Out of scope

- Store graphics (feature graphic, screenshots, 512 px icon): made in a design tool, not here.
- Automated upload to Play (service account, Gradle Play Publisher or similar): nothing deferred
  until the beta shows it is needed.
- Translating the website, privacy page included: nothing deferred.

## Execution

Branch `claude/project-thread-4ownng`. Implemented as planned.

## Review

See the pull request for the check output against each criterion. The release workflow change can
only be proved by a dry run (*Actions → Release → Run workflow*), which needs the signing secrets.
