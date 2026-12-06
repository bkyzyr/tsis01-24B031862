# Reflection (400-600 words)

## From first prompt to launch
I did not start with the coding tool. First I wrote requirements, risks and a design with an AI assistant, and only then gave the coding tool a prompt with my facts, the required markup and the rules for languages. The first result looked fine in the preview. After I opened it in DevTools and on a phone.

Between the first output and the release I did not make any changes in codes.But I deleted unused files, a library, CSS that did nothing. I kept every AI exchange in its own chat and saved each prompt exactly as I sent it. When an answer was wrong I did not just ask again in general terms. I pasted the failing code, described what I saw and what I expected, and that gave better answers. I rewrote 0 sentences that sounded generic or said more than I had actually done.

## What I verified
I ran 7tests and recorded them in docs/tests.csv. 7 passed at once and 0failed. I read the Kazakh and Russian text on the deployed site, and Amina tested the site on IPhone 15 Pro Max and didnt find any problems or errors. I searched the repository and its history for passwords and keys and found none.

The AI review gave 24 findings. I accepted 7, corrected one and rejected one. In exchange R05 the assistant said "In the Kazakh text:

subjects.webText has "тәжіриберім", which looks like a misspelling of "тәжірибем" and is ungrammatical in context.
subjects.dbText is a sentence fragment with no main verb.
intro.text uses "тату" (peaceful, harmonious) for "friendly", and a word like "ашық" or "қарым-қатынасқа ашық" may fit better." I only noticed it when I tested it myself. A confident answer from an AI told me nothing about whether it was correct.

## Remaining limitations
- The Kazakh text was checked by my friend Amina, not by a professional translator.
- All tests are manual. The repository has no automatic test run.
- The site depends on free hosting that does not promise uptime.

## Next improvement
The next thing I would do is write browser tests for the language switcher. The coding tool saved me typing time. It did not save me the work of deciding what to build, testing it and checking that every claim on the site is true.
