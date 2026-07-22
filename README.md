# Chord Chart Studio

Chord Chart Studio is a tool to create, manage and format chord charts - e.g. song transcriptions made of chords and lyrics - for printing and viewing on screen. It can import and export songs from popular formats and websites, such as ChordPro and Ultimate Guitar.

Chord Chart Studio leverages the ChordMark format, which is the most powerful syntax to write chord charts.

See it in action here: https://chord-chart-studio.netlify.app

## About this fork

This repository is a personal-use fork of [no-chris/chord-chart-studio](https://github.com/no-chris/chord-chart-studio), originally created by Christophe Noël. It is maintained by Kevinz and remains licensed under the [GNU General Public License v3](./LICENSE).

Sincere thanks and respect go to Christophe Noël and all contributors to the original project for creating and sharing such a capable foundation. This fork exists because several desired changes are highly localized or specific to the maintainer's personal workflow, particularly those related to Chinese-language input and presentation. Since these changes may not fit the upstream project's broader scope, maintaining them in a separate fork is more practical than opening issues or pull requests for each one.

The fork keeps the original ChordMark-based editing workflow while adding changes that are useful for its maintainer's day-to-day use, including:

- a Chinese-localized user interface;
- support for writing Chinese lyrics naturally, without requiring spaces between Chinese characters;
- color printing and PDF export with selectable highlight color schemes for keys, chords, and section labels;
- improvements to importing, file management, layout, and printing;
- updated Node.js, Yarn, Vite, Jest, and application dependencies for a more current build toolchain and fewer known dependency vulnerabilities; and
- an in-application notice describing the upstream project, attribution, license, and fork-specific changes.

ChordMark documentation is available from the [ChordMark overview](https://chordmark.netlify.app/docs/overview) and the [story behind the format](https://chordmark.netlify.app/docs/overview/story).

Application data, including locally created songs and their formatting preferences, is stored in the browser's local storage. Clearing site data will remove it, so important songs should be exported and backed up separately.

## Available packages

| Package name                                                                                                 | Description                                                                       |
| ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| [chord-chart-studio](https://github.com/no-chris/chord-chart-studio/tree/master/packages/chord-chart-studio) | The main application source code                                                  |
| [documentation](https://github.com/no-chris/chord-chart-studio/tree/master/packages/documentation)           | The documentation website                                                         |
| [webextension](https://github.com/no-chris/chord-chart-studio/tree/master/packages/webextension)             | Highly experimental browser extension to import chord charts from other websites. |
