# Changelog

All notable changes to Zapper are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Google Play: the release workflow also builds a signed app bundle for Play, the website has a
  [privacy policy](https://throughthewind.github.io/zapper/privacy.html), and the store listing is
  written in all five languages.

## [1.2.0] - 2026-11-26

### Added

- Android TV and Google TV support (Sony, TCL, Hisense, Philips, Chromecast with Google TV, Nvidia
  Shield and others), over the Android TV Remote protocol v2: found on the network or added by IP
  address, paired once with the 6-character code the TV shows, then keys with long press, typing
  into the TV and app shortcuts (#24).
- Zapper speaks French, Spanish, German and Polish as well as English. It follows the phone's
  language, and on Android 13 and later Settings > Language opens the system's per-app language
  choice.

### Fixed

- A single digit key from the catalog showed "DIGIT 1" on the remote and "DIG" in the catalog;
  it now shows the digit.

## [1.1.0] - 2026-11-20

### Added

- A Next HDMI key in the edit mode catalog (System group), labelled "HDMI" on the remote. On
  Samsung TVs it switches to the next HDMI input.

### Changed

- Samsung TVs no longer offer the HDMI 1 to 4 keys, because TVs from 2018 on ignore them. Keys
  already placed stay in the layout, greyed out with the reason; Next HDMI replaces them.

### Fixed

- With the TV off, the status no longer flickers between "TV off" and "Connecting" while the
  app keeps checking for it in the background. It connects as soon as the TV answers.

## [1.0.0] - 2026-11-15

### Added

- When the TV cannot be reached, a banner on the remote offers Retry and Switch TV, and tapping a
  key says "Not connected" with Reconnect.
- A guide for adding a TV brand, `docs/adapters.md`, starting from an example adapter that is
  tested in CI.

### Fixed

- TalkBack can use the remote: each key is read once by its action, a double tap presses it, and
  keys read as disabled while no TV is connected. The connection chip and banners are announced
  when they change.
- Key text follows the phone's font size and shrinks to fit its key instead of being cut off; the
  welcome screen scrolls at large font sizes.

## [0.2.0] - 2026-11-15

### Added

- Source and HDMI 1 to 4 keys in the edit mode catalog (System group). HDMI keys switch
  straight to a port on Samsung TVs that support it; some models ignore them.
- Edit mode, from the pencil on the remote: drag keys to move them, resize them with a handle,
  remove them with the badge or the trash zone, and add keys, rockers, the D-pad, app shortcuts,
  spacers and labels from a catalog. Each key can get a label, an icon, a colour and repeat while
  held. Undo reverts edits one at a time; Done saves, Back asks before discarding.
- Pages: add, rename, reorder and delete them in edit mode.
- Each TV keeps its own layout, which can be reset to the default or copied from another TV.
- Export a layout as a `.json` file through the share sheet, and import one. Buttons this version
  cannot run are kept as placeholders.
- Settings: theme (System, Light, Dark, OLED black), colour (Dynamic or six presets), key shape,
  haptics (Off, Light, Strong), click sound, repeat speed, saved TVs, layout and About. Changes
  apply at once.
- Power turns the TV on when it is off, with Wake-on-LAN. The status chip says when the TV is off
  or in standby, and a one-time tip explains the TV setting to enable when it does not wake.
- App shortcuts: Netflix and YouTube on the main page, and an Apps page with Prime Video,
  Disney+, Apple TV, Spotify and Plex. The app opens under whichever id the TV lists, and a
  shortcut to an app the TV lacks says so.
- A Keyboard key opens the phone keyboard to type into the TV's search fields. It also opens by
  itself when the TV shows its own keyboard.

### Changed

- The phone volume keys switch moved from the TV sheet to Settings > Controls; the sheet now
  opens Settings.
- Volume and channel keys placed on their own repeat while held, like the rockers.

## [0.1.0] - 2026-11-15

### Added

- An app icon, with a monochrome version for themed icons.
- Discovery also sweeps the phone's Wi-Fi subnet, so the TV is found on routers that block
  multicast.
- Finds Samsung TVs on the Wi-Fi automatically, or by IP address, with tips when nothing is found.
- The phone's volume keys change the TV volume while a TV is connected; a switch in the TV sheet
  turns this off.
- The default remote: power, source, menu, a round D-pad you can hold or swipe, volume and
  channel rockers, media controls, and a number pad on its own page. Keys a TV does not support
  are greyed out.
- Reconnects by itself when the app opens, when Wi-Fi returns or when the TV comes back, and
  lets go of the TV when the app is in the background. A status chip shows the connection.
- Saved TVs: switch between them, rename, forget, see their details, and pick the one the app
  opens on.
- Guided pairing: the app shows what to accept on the TV, explains a refusal or a timeout, and
  pairs again by itself when the TV forgets the phone.
- Pairing secrets are encrypted with a key kept in the Android Keystore, and the TV's certificate
  is pinned on first pairing, so another device cannot pretend to be the TV.
- Project scaffold: Kotlin and Jetpack Compose app, brand adapter contract, and a first Samsung
  Tizen adapter that pairs and sends keys.

[Unreleased]: https://github.com/ThroughTheWind/zapper/compare/v1.2.0...HEAD
[1.2.0]: https://github.com/ThroughTheWind/zapper/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/ThroughTheWind/zapper/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/ThroughTheWind/zapper/compare/v0.2.0...v1.0.0
[0.2.0]: https://github.com/ThroughTheWind/zapper/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/ThroughTheWind/zapper/releases/tag/v0.1.0
