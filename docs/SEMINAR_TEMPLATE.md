# BA Medicale seminar template (locked)

Reference: the 19 September 2026 seminar, `events/management-thyroid-nodules-2026.html`. New seminars, online or offline, follow this structure. Last checked against commit `3ea37c8`.

## Contents
- [Page structure](#a-page-structure)
- [Content fields](#b-content-fields)
- [Upcoming and Past](#c-upcoming-and-past)
- [Online and offline](#d-online-and-offline)
- [Add a new seminar](#e-add-a-new-seminar)
- [Rules](#f-rules)
- [Attendance and quiz rules](#g-attendance-and-quiz-rules)
- [Home page pop-up](#i-home-page-pop-up)
- [Approval, registration, attendance and presentations](#j-approval-registration-attendance-and-presentations)
- [Timed ice-breaker quiz](#k-timed-ice-breaker-quiz)

## How it is built
`content.js` (`seminars` record) → `scripts/event-template.js` → `events/<slug>.html`. Never edit the generated page. `app.js` renders the Seminar Library cards, Quick Read and share tools from the same record.

## a. Page structure
In order. "Ref only" marks behaviour the code limits to the reference seminar's ID.

1. Header and navigation (shared shell).
2. Breadcrumb: Home / Courses & Seminars / disease group / condition.
3. Hero, left: format label; badges (audience, disease group, condition); title; optional subtitle; summary; Date, Time, Format (shows `location`), Registration cost if `commercial` is set; published date.
4. Hero buttons, each only when it applies: Open registration, Google Calendar (`calendarIcs`), second registration link (`secondaryRegistration`), Seminar attendance (event listed in `attendance/config.json`).
5. Hero, right: official poster; click to enlarge.
6. Attendance cards, BA Medicale and LMS, each with a QR (ref only).
7. Registration tools block with QR (upcoming, with `registration` and `registrationQrSvg`).
8. BA Medicale Live Quiz block (event listed in `quiz/config.json`): Play, Top 5 results, QR.
9. LMS Live Quiz block (ref only).
10. Event overview: organizer, host, audience.
11. Program focus: one entry per session. A matching presentation record (same `eventId` and speaker) adds preview image, Full Read and Quick Read.
12. Faculty and moderation, then accreditation.
13. Participation information: optional quota, then contact.
14. Related learning, from registry records linked to the event.
15. Share and Promote Event.
16. Previous Event, Seminar Library, Next Event.
17. Promotion dialog, footer.

**Quick Read** (Seminar Library): format label, badges, title, summary, Date, Time, Format, published date, Open registration (upcoming), link to the event page, poster, program, faculty, topics, organizer.

## b. Content fields
Placeholders in angle brackets are never published. R = required (the build or template fails or renders wrongly without it), O = optional.

| Field | Type | Example (19 Sept) | R/O |
|---|---|---|---|
| `id` | string | `management-thyroid-nodules-2026` | R |
| `slug` | string, same as `id` | `management-thyroid-nodules-2026` | R |
| `detailUrl` | `events/<slug>.html` | `events/management-thyroid-nodules-2026.html` | R |
| `contentType` | string | `Seminar` | R |
| `publishedDate` | `YYYY-MM-DD` | `2026-08-22` | R |
| `primaryAudience` | `PUBLIC`, `DOCTOR` or `HEALTHCARE WORKER` (ask; never infer) | `DOCTOR` | R |
| `primaryDiseaseGroup` | taxonomy ID | `endocrine-metabolic` | R |
| `secondaryDiseaseGroups` | list | `["cancer-neoplastic"]` | O |
| `diseaseCondition` | string | `Thyroid nodules` | R |
| `topics` | list | `["Diagnosis", "Imaging"]` | R |
| `title` | string | `Management of Thyroid Nodules — How to Make a Good Diagnosis?` | R |
| `subtitle` | string | not used | O |
| `previousTitles` | list | earlier title wording | O |
| `summary` | string; page and search description | one sentence on audience and topics | R |
| `format` | string | `Live webinar` | R |
| `attendanceMode` | string | `Online` | R |
| `startDate`, `endDate` | ISO 8601 with `+07:00` | `2026-09-19T09:00:00+07:00` | R |
| `date` | display text | `Saturday, 19 September 2026` | R |
| `time` | display text | `09.00–11.00 WIB` | R |
| `location` | string | `Zoom Meeting` | R |
| `organizer`, `host` | string | `Department of Head and Neck` | R |
| `audience` | list of sentences | `["For general practitioners and specialists across Indonesia."]` | R |
| `sessions` | list of `[topic, speaker, speakerId?]` | three sessions | R |
| `faculty` | list of `[role, name]` | keynote, speakers, moderator | R |
| `contact` | string | `<contact name and public phone> · support@bamedicale.com` | R |
| `quota` | string | empty after the event | O |
| `outcomes` | list | `["Expert speakers"]` | O, not shown on the page |
| `accreditationLabel`, `accreditation` | string | `Accreditation A — Ministry of Health`, `<number>` | O, only if verified |
| `isAccessibleForFree` | boolean | `true` | O |
| `maximumAttendeeCapacity` | number | `1000` | O |
| `commercial`, `price`, `currency` | `Free`/`Paid`, number, code | not used | O |
| `approved` | boolean, default `false` (section j) | `false` | R |
| `popupFrom`, `popupUntil` | WIB time, `+07:00` (section i) | `<YYYY-MM-DD>T00:00:00+07:00` | **REQUIRED**, no default |
| `registrationUrl` | https URL; empty until known (section j) | `<https registration URL>` or `""` | O |
| `attendanceOpenAt`, `attendanceCloseAt` | WIB time, `+07:00` | `<seminar date>T<HH:mm>:00+07:00` | R with attendance |
| `registration` | older field, kept for the 19 Sept record | `<registration URL>` | O, not for new seminars |
| `secondaryRegistration` | `{label, url}`, HTTPS | `{label: "<label>", url: "<form URL>"}`; removed after the event | O |
| `registrationQrSvg` | asset path | not used | O |
| `calendarIcs` | any non-empty value turns the button on | not used | O |
| `artwork` | image path | `assets/events/<slug>-official-poster.jpeg` | R |
| `artworkWidth`, `artworkHeight`, `artworkAspectRatio` | number, number, `W / H` | `1055`, `1491`, `1055 / 1491` | O, set them for correct framing |
| `promoArtwork`, `promoArtworkWidth`, `promoArtworkHeight` | home pop-up image | home promo poster | O |
| `promotion` | `{hook, teaser[], cta, hashtags[]}` | one hook, one teaser line, three hashtags | R |
| `shareImage` | `{width, height}`; the page shares its own `*-official-poster.png` or `.webp` instead of the logo | O |

## c. Upcoming and Past
- **Seminar Library** (every seminar): upcoming while `endDate` is now or later (nearest first, up to six), otherwise past (newest first, ten per page). The visitor's clock decides.
- **Search metadata** (every seminar): `EventCompleted` after `endDate`, set at build time.
- **Page and Quick Read** (every seminar): after `endDate`, `Live webinar` shows as `Past webinar` and Open registration and the registration QR block are hidden. The visitor's clock hides them on an already built page too.
- **Home pop-up** (every seminar with pop-up dates): see section i.

The 19 September page is locked: it has no Next Event link and ignores other seminars in Related learning.

After the event, update the record by hand: past-tense `summary` and `promotion.teaser`, empty `quota`, remove `secondaryRegistration`, remove seat and sign-up lines from `audience`. Rebuild. Leave the poster as it is.

## d. Online and offline

| | Online | Offline |
|---|---|---|
| `format` | `Live webinar` | `In-person seminar` |
| `attendanceMode` | `Online` | `Offline` |
| `location` | platform, for example `Zoom Meeting` | venue name and city |
| Search metadata | virtual location | physical place named by `location` |
| Past label | `Past webinar` | keeps `format` |

Attendance, quiz, registration and accreditation work the same way for both. Never put a meeting link or passcode in the record.

## e. Add a new seminar
1. Confirm the verified source, the poster and the Primary Audience. Ask if the audience is missing. Draft outside the repository until Nana says "approved" (section j).
2. Save the poster as `assets/events/<slug>-official-poster.jpeg`, unaltered.
3. Add the record to `seminars` in `content.js` using section b.
4. `npm run seminars:build`
5. If a presentation or video exists, add its record with `eventId` set to the new ID, then `npm run content:build`.
6. **New tracker tab.** Create a new tab for this seminar only, with the same columns as the 19 Sept tab plus a seminar date column. Read the note in section g before adding the column.
7. **New attendance link.** `npm run attendance:build -- --event=<id>`, then follow `docs/seminar-attendance.md`. The Apps Script update and `setupAttendance` need the owner.
8. **New quiz link**, if a quiz is wanted: add to `quiz/config.json` and `quiz/questions.json`, `npm run quiz:build`; see `docs/live-quiz.md`. Questions come from approved material. The quiz needs its own result tab.
9. **Set the close date** before the seminar: `Open At` and `Close At` in the `Events` tab (attendance) and in `Quiz Control` (quiz), with Manual Override on `AUTO`. `Close At` falls on the seminar date.
10. **Set pop-up dates and upload the poster** (section i).
11. `npm run content:build`, `seminars:check`, `content:check`, and `attendance:check` or `quiz:check` if used.
12. `npm run public:visual-check`, locally with `QA_ORIGIN`, then on the live site after push.
13. Commit intended files, push `main`, open the live page, request Search Console indexing.

## f. Rules
- Never edit, crop or redesign approved or doctor-made material. Report problems instead.
- Never invent medical facts, credentials, accreditation, schedules or speakers.
- Keep personal data, attendee data, form responses, sheet IDs, passcodes and credentials out of the repository (it is public). Publish only a contact the organizer approved for publication.
- Doctor name exact: Dr. dr. Bob Andinata, Sp.B., Subsp. Onk(K).
- The 19 September seminar stays unchanged as the reference.

## g. Attendance and quiz rules
Locked.
- Each seminar gets its own new attendance link and quiz link, in the 19 Sept format: `/attendance/<event-id>.html` and `/quiz/<event-id>.html`. Never reuse another seminar's link.
- Each seminar gets its own new tab in the tracker sheet. Never share a tab between seminars and never merge their data.
- Any combined view or summary must have a seminar identifier column (seminar name plus seminar date) on every row, so each row traces to one seminar.
- Links freeze on the seminar date: after the close date the attendance and quiz forms reject new submissions and show a clear "closed" message.

### How the close date is enforced
| Form | Setting | Enforced by |
|---|---|---|
| Attendance | `Events` tab: Manual Override (G), Open At (H), Close At (I) | `resolveSchedule_` in `scripts/attendance/backend.js`, checked on every submission |
| Quiz | `Quiz Control` tab: Manual Override (B), Open At (D), Close At (E) | the same function, checked when a quiz attempt starts |

`AUTO` follows the two dates and fails closed if either is missing. `OPEN` ignores the close date, so never leave a finished seminar on `OPEN`. A quiz attempt started before the close time can still be submitted within its three minutes.

### Script changes needed before the next seminar
These rules are not fully supported yet. Each needs an approved change and an Apps Script redeploy by the owner.
- The deployed attendance script accepts exactly the 12 current headers. The repository script adds the `Seminar` column for new tabs; until it is redeployed, do not add that column by hand.
- Quiz setup exists only for the two 19 Sept quizzes (`setupQuiz`, `setupLmsQuiz`, tabs `BAGames19Sep` and `LMSGames19Sep`). A new quiz needs its own setup entry.

## i. Home page pop-up
The pop-up shows the seminar poster on the Home page before the seminar.

**Rule.** It shows from its show-from date until the seminar day at 00:00 Jakarta time (WIB), then comes down automatically. The seminar day itself shows no pop-up.

### Fields for a new seminar
| Field | Type | Placeholder | R/O |
|---|---|---|---|
| Poster file (`promoArtwork`) | image path; falls back to `artwork` | `assets/events/<slug>-home-promo.jpeg` | O |
| `promoArtworkWidth`, `promoArtworkHeight` | number | `<width>`, `<height>` | R with `promoArtwork` |
| Show-from date (`popupFrom`) | ISO 8601 with `+07:00` | `<YYYY-MM-DD>T00:00:00+07:00` | **REQUIRED** |
| Take-down date (`popupUntil`) | ISO 8601 with `+07:00`; seminar day at 00:00 | `<seminar date>T00:00:00+07:00` | **REQUIRED** |

### How take-down is decided
The Home page compares the current instant with both `+07:00` dates, so every visitor switches at the same moment. A seminar without them gets no pop-up. If two windows overlap, the earlier seminar shows. The build rejects other time zones and reversed dates.

### Dismissing
Close button, click outside the poster, or Esc. Nothing is stored, so it returns on every visit to the Home page until take-down. The poster and the button link to the seminar page.

### Poster fails to load
The pop-up still opens, showing the image's alt text in the poster area. Title, date and View Seminar Details still work. Check the poster URL on the live site.

### Code
`homeSeminarPromotion` and `initHomeSeminarPromotion` in `app.js`; styles `.home-seminar-promo` in `styles.css`; no markup in `index.html`. The device clock supplies the current time.

## j. Approval, registration, attendance and presentations
**Status.** The website side is live. The attendance script change (seminar column, preset open and close times) is in the repository but **not deployed** to Apps Script.

### Drafts and approval
Keep a seminar that Nana has not approved **outside the repository**, in `D:\\Projects_Nana\\_seminar_drafts\\<slug>\\` (record and poster). The repository is public, so anything committed stays readable in its history even when the page is hidden. Only after Nana says "approved": copy the record into `content.js` with `approved: true`, add the poster, build and commit.

### Approval
`approved` defaults to `false`. Without `approved: true` there is no seminar page, pop-up, library entry, homepage entry or sitemap line, even after `popupFrom`. The record and poster are still readable by anyone, because `content.js` and `assets/` are public. Keep unconfirmed details out of the repository. The build stops if an unapproved seminar already has a generated page.

### Pop-up dates
`popupFrom` and `popupUntil` are REQUIRED on every seminar. A missing or invalid value stops the build with the seminar's ID.

### Registration
Registration is on the external Kemenkes platform. An empty `registrationUrl` shows "Registration link coming soon", with no button and no QR. A value shows the button and a QR made by the build itself. Anything that is not https stops the build.

### Attendance
The seminar page shows an attendance button and QR. The form accepts submissions from `attendanceOpenAt` until `attendanceCloseAt` and shows a message outside that window. Each new seminar gets its own tab with the 19 Sept columns plus `Seminar` (title and date). The 19 Sept tab keeps its 12 columns.

The times are copied into the `Events` tab only when the tab is first created. To change them later, edit the `Events` tab.

### Presentations
A new seminar has no presentation section. Add the presentation after the seminar, as a separate article, only when Nana provides the file. Never link one before the seminar; the build stops if you do.

## k. Timed ice-breaker quiz
A light, Kahoot-style round for a webinar: 5 multiple-choice questions, a stopwatch per question, one score and one rank. No certificate and no SKP are tied to it. It is separate from the 19 Sept quiz and attendance code.

### Fields (seminar record in `content.js`)
| Field | Type | Placeholder | R/O |
|---|---|---|---|
| `quizOpenAt` | ISO 8601 with `+07:00` | `<YYYY-MM-DD>T<HH:MM>:00+07:00` | R for the timed quiz |
| `quizCloseAt` | ISO 8601 with `+07:00`, end-exclusive | `<YYYY-MM-DD>T<HH:MM>:00+07:00` | R with `quizOpenAt` |
| `secondsPerQuestion` | number, default 20 | `20` | O |
| `quizTestPage` | `quiz/<slug>-t<6 chars>.html`, unlisted, noindex | `quiz/<slug>-t<random>.html` | R with `quizOpenAt` |

The seminar page shows the quiz block only between `quizOpenAt` and `quizCloseAt` (visitor clock, compared as absolute times, so every time zone behaves the same). The quiz server enforces the same window. `npm run quiz:timed-build` writes `quiz/<id>.html` and the test page; `--check` verifies them. The pages hold no questions and no key.

### Rules
- Rank: more correct answers ranks higher; ties go to the lower total time; still equal to 0.1 s, the earlier finish. Shown as "X/Y" among doctors who have finished at that moment.
- Speed is the server's time from `start` to `finish`. Browser times are never sent or used. A finish under 15 s is rejected, so the page waits until 16 s have passed since start before it sends the answers.
- Each seminar uses its own tab, named `Quiz <YYYY-MM-DD>` in the tracker spreadsheet, and its own standalone Apps Script web app. Rows carry the seminar name and date. The tab is written only by that script.
- One completed attempt per email (trimmed, lowercased). At most 3 starts per email.
- All times are WIB (`+07:00`) and shown as "WIB". The script's `appsscript.json` time zone is `Asia/Jakarta`.
- The timer runs in the browser, so it deters casual lookup only.

### Test mode
A request that carries the script property `TEST_TOKEN` ignores the public window, the one-attempt rule and the start cap, writes to a separate blank spreadsheet ("Quiz TEST - BA Medicale", ID in `TEST_SHEET_ID`), and shows a TEST MODE banner. When `TEST_OPEN_AT` and `TEST_CLOSE_AT` are set (WIB, `+07:00`), the token works only inside that tester window; outside it the request is treated as public, and a half-set or malformed pair fails closed. The token reaches the server only from the unlisted test page's query string (removed from the address bar on load). A wrong or missing token behaves as public. The token lives only in script properties, never in the repo, page source or logs.

### The key never goes in the repo
The questions, the answer key and the script code live only in the private draft folder outside the repo. The repo holds the page shell, `quiz/timed/config.json` (the web app URL) and this document. Never commit questions, keys, tokens or emails.

### Go-live checklist
1. Private script deployed as a web app (Execute as: Me, Access: Anyone); the `/exec` URL is in `quiz/timed/config.json`.
2. Run `setupQuizTab` once; the tab `Quiz <date>` holds only its header row.
3. Set `QUIZ_OPEN_AT` and `QUIZ_CLOSE_AT` (script properties) and the same two values in the seminar record; rebuild and publish.
4. Delete `TEST_TOKEN`. Confirm the old token is now refused as test mode (the quiz answers as public).
5. Run one public-mode smoke test, then confirm the tab still holds the header row only (delete the smoke row and its start record only with the owner's consent).
