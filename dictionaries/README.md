# Dictionaries

`en.json` is complete. `ml.json` (Malayalam) and `hi.json` (Hindi) translate navigation, headings, calls to action and key introductory text. Any key missing from them falls back to English automatically (see `lib/i18n.ts`), and long-form page text is currently shown in English with a short notice.

**ml.json and hi.json need native-speaker review before launch.** They were prepared without a native-speaker check; please have a fluent Malayalam and a fluent Hindi speaker review every string, including the transliteration of the academy's and founder's names.

To add a translation, copy a key from `en.json` into the other file with the same path and translate the value.
