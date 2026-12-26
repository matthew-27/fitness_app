# Stride

A bilingual React Native app for iOS and Android built with Expo and TypeScript.
The home screen opens a library of nine physical assessments. Each guide includes
equipment, safety precautions, steps, what to record, and a link to the original protocol.

Choose English or Traditional Chinese at the top of any screen. The initial language
follows the device locale. Bookmarks and language preferences stay on the device.
The app does not collect health measurements or provide diagnostic scores.

## Development

Use Node.js 24 and npm. Install dependencies with `npm ci` and launch Metro with
`npm start`. Open the project with an Expo Go client compatible with Expo SDK 58.
For a local simulator, use `npm run ios` on macOS with Xcode or `npm run android`
with a configured Android emulator. For the web preview, use `npm run web`.

- `npm run typecheck` checks TypeScript.
- `npx expo export --platform all` produces the web and native JS bundles.
  Creating signed store releases requires separate native builds and credentials.

## Content

The nine guides follow the Physical Assessments handout. The bilingual instructions
and reference URLs are in [src/assessments.ts](src/assessments.ts). The original
four-stage balance link returned 404, so that guide uses the
[CDC STEADI protocol](https://www.cdc.gov/steadi/media/pdfs/STEADI-Assessment-4Stage-508.pdf).
The four-square cognitive guide uses the [University of North Dakota study](https://commons.und.edu/pt-grad/679/).
The other guides link to the Shirley Ryan AbilityLab Rehabilitation Measures Database.

Illustrations are for navigation. Follow the written instructions with the indicated
helper or clinician. Have the content reviewed by a clinician before a public release.
