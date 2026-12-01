# Blinded title & abstract screening

A small website for assessors to screen titles and abstracts independently.

- **Any number of assessors** can be set up. **Each record is screened by two of them**, and by **a third only if the first two disagree or both say Maybe**. The third can be any assessor who is not one of that record's first two.
- **Assessors** open a web page (hosted free on GitHub Pages), sign in with a personal access code, and mark each record **Include / Maybe / Exclude**. They only see the records they may screen.
- **Results** are written to a Google Sheet owned by an **independent person**, who is the only one with access. It shows each record's decisions side by side, the third assessor's resolution, a final decision, workload, percent agreement and Cohen's kappa.

```
Reviewer browser  ──(access code)──▶  Google Apps Script web app  ──▶  Google Sheet
 (GitHub Pages)                       runs as the independent person    (only they can open it)
```

The GitHub repository contains **only code**. No records, decisions or reviewer codes are stored in it.

## Who can see what

- **The web page is public.** Anyone with the link sees the sign-in screen and the criteria wording. Without a valid access code they cannot read or save anything, because every request to the backend is checked.
- **Blinding:** an assessor's browser only receives their own records and *their own* decisions. The one exception is a **third assessor**, who also receives the first two assessments (unnamed, as *Assessor 1* and *Assessor 2*) for the records they are deciding, and only once a record needs them. Nobody's identity is ever sent, and the first two assessors never see the third's decision.
- **Public demo:** a **Try the demo** button on the sign-in page (or `?demo` on the URL) opens fictional records, with nothing sent or saved. See "Public demo" below.

## Files

| File | Purpose |
|---|---|
| `index.html`, `style.css`, `app.js` | The screening website |
| `config.js` | Settings you edit: backend URL, exclusion reasons, inclusion/exclusion criteria, demo on/off |
| `demo-records.js` | Eight fictional records for the public demo |
| `apps-script/Code.gs`, `apps-script/appsscript.json` | The backend, pasted into Google Apps Script |

## Setup (about 20 minutes)

The independent person does steps 1 to 5. Whoever manages the GitHub repo does steps 6 to 7.

### 1. Create the spreadsheet
Create a new Google Sheet **with the independent person's Google account**. Do not share it with the reviewers.

### 2. Add the backend
1. In the sheet: **Extensions → Apps Script**.
2. Replace the contents of `Code.gs` with `apps-script/Code.gs` from this repo.
3. *Project Settings (gear icon) → tick "Show appsscript.json manifest file in editor"*, then replace its contents with `apps-script/appsscript.json`.
4. Save, then reload the spreadsheet. A **Screening** menu appears.

### 3. Set up the sheets
**Screening → 1. Set up sheets** (approve the permissions the first time). This creates:

- `Records`: one row per record
- `Reviewers`: one row per assessor, with a randomly generated access code (it starts with `R1`, `R2` and `R3`) and `status` and `max_records` columns
- `Decisions`: the append-only log of every decision

**Add all your assessors** to `Reviewers`: type a unique ID (`R4`, `R5`, …) and a name on each new row, then run **Screening → 2. Generate missing access codes**. Any number is fine.

### 4. Add the records
Paste or import your records into `Records` with these columns:

`record_id | title | abstract | authors | year | journal | doi | assessor_1 | assessor_2 | assessor_3`

`record_id` must be unique. Only `record_id` and `title` are essential. Leave the last three blank for now. You can export records from a reference manager (Zotero, EndNote, Rayyan, Covidence, etc.) as CSV and map the columns.

### 4b. Assign two assessors to each record
`assessor_1` and `assessor_2` hold the reviewer IDs of the two assessors for that record. Either:

- **Automatic:** leave them blank and run **Screening → 3. Assign two assessors to unassigned records**. Each record gets two different assessors and the workload is kept even.
- **By hand:** type the IDs yourself (for example `R1` and `R4`). You can mix both: records that already have an assignment are left alone.

**Limiting an assessor's share (optional).** To stop someone being given too many records, type a limit in their `max_records` cell in `Reviewers`: a percentage such as `5%` (of **all** records) or a whole number of records above 1 such as `40`. It is rounded down. For example, with 400 records, `5%` means at most 20. Leave it blank for no limit. (Don't type a plain `1`: it is read as 100%.)

- The limit counts everything the person holds, as first or third assessor, including records you assigned by hand.
- It applies when menu items 3 and 4 assign automatically. Hand-typed assignments are never blocked.
- Each record still gets two *different* assessors. If limits leave fewer than two assessors with room, those records stay unassigned and the message tells you how many. Raise a limit or add an assessor, then run item 3 again.
- Limits only restrict the share; items 3 and 4 still keep the workload as even as the limits allow.

Do this **before screening starts**. It never reassigns a record that already has decisions. If both cells are left blank and you never run the assignment, the record is screened by the first two active assessors in `Reviewers`.

An ID that isn't in `Reviewers`, or two identical IDs on one record, shows as `Check assignment` in the summary, and nobody will see that record until it is fixed.

### 4c. Third assessor (conflicts and double Maybes)
A record **needs a third assessor** when both of the first two have decided and either their decisions **differ** (for example Include vs Exclude, or Include vs Maybe) or they **both said Maybe**.

The third can be **any active reviewer who is not the first or second assessor of that record**, though they may be a first or second assessor on other records. This needs at least three people in `Reviewers`. Choose them in the `assessor_3` column:

- **Automatic:** run **Screening → 4. Assign a third assessor where needed**. It fills `assessor_3` for every record that currently needs one, keeping the workload even. Run it again whenever more disagreements have come in. It never overwrites an `assessor_3` that is already filled in.
- **By hand:** type a reviewer ID into `assessor_3`. You can fill it in ahead of time; it has no effect until the record needs a third assessor.

The third assessor **cannot see a record until it needs them**, and then sees the first two assessments (decision, reason and note) in an "Earlier assessments" box. Their **Include or Exclude becomes the final decision**. They must **refresh the page** (or sign out and in) to see newly arrived records, because their list grows as the first two finish.

### 4d. If your reviewers change
Reassignment never touches work that has been done, and no decision is ever deleted.

- **Unassign records not yet assessed (all):** records with no decisions from anyone lose `assessor_1`, `assessor_2` and `assessor_3`. On records that already have decisions, a third assessor who hasn't decided yet is removed.
- **Unassign one reviewer's records not yet assessed:** enter a reviewer ID. Records nobody has started return to the unassigned pool, and an undecided third-assessor slot is cleared. If the other first-round assessor has already decided, the record is left alone and the message tells you how many, so you can change those by hand.
- **Take a reviewer off (no new assignments):** enter a reviewer ID. They are marked `Inactive` in `Reviewers` (you can also type `Inactive` in the `status` column yourself; blank means active), cannot sign in, and are skipped by menu items 3 and 4. Their unassessed records are released as above. **Everything they already assessed stays**, assigned to them, in `Decisions` and `Summary`. To bring someone back, clear their `status` cell.

After any of these, run menu items 3 and 4 to reassign what was released. A hand-typed `assessor_3` who is inactive is treated as invalid.

### 5. Deploy the web app
1. In Apps Script: **Deploy → New deployment → type: Web app**.
2. **Execute as: Me**. **Who has access: Anyone**.
3. Deploy and copy the **Web app URL** (it starts with `https://script.google.com/macros/s/...`).

"Anyone" only means the URL is reachable. Every request still needs a valid reviewer access code.

> If the independent person uses a Google Workspace (work/school) account, the organisation may block "Anyone". A personal Google account avoids this.

### 6. Configure the website
Edit `config.js` and set `APPS_SCRIPT_URL` to the URL you copied. Adjust the exclusion reasons and criteria wording if needed.

### 7. Host on GitHub Pages
1. Push this folder to a GitHub repository.
2. **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**.
3. After a minute the site is live at `https://<username>.github.io/<repo>/`.

### 8. Hand out access
Send each reviewer the site URL and **their own** access code from the `Reviewers` sheet, through a private channel.

## Using the website

- **I / M / E** keys record Include / Maybe / Exclude. **← →** move between records. **N** jumps to the next unscreened record.
- **Exclude** opens a list of exclusion reasons (set in `config.js`). Picking a reason saves the decision; nothing is saved before that. **Esc** or Cancel closes the list. With the list open, keys **1–9** pick a reason.
- **Maybe** opens a note box. A note explaining the uncertainty is required, and nothing is saved until one is written (**Ctrl/⌘ + Enter** or *Save Maybe*; **Esc** cancels). This is the only place a note is written.
- The backend enforces both rules, so an Exclude without a reason or a Maybe without a note is refused.
- A collapsible **Inclusion & exclusion criteria** box sits between the decision buttons and the abstract. Its wording comes from `CRITERIA` in `config.js`; an empty part is hidden.
- **Layout:** on a wide screen (about 1000 px and up) the title spans the top, the abstract is on the left (a longer preview, still collapsible), and the decision buttons and criteria box are on the right. On narrower screens everything stacks: decision, criteria, abstract.
- A reviewer can change an earlier decision. Every change is added to the `Decisions` log with a timestamp, and the latest one counts.
- Optional keyword highlighting is stored only in the reviewer's own browser.

## Public demo (no access code needed)

The sign-in page has a **Try the demo** button, and `https://<username>.github.io/<repo>/?demo` opens it directly. It uses eight fictional records from `demo-records.js`, follows the same rules as the real site, and runs entirely in the browser: no request is made to the backend, nothing is saved, and the choices disappear when the tab is closed or **Exit demo** is pressed. Records D7 and D8 show a third assessor's view. It works even before `APPS_SCRIPT_URL` is set, so it is also the quickest way to try the site locally (open `index.html` and press the button).

To turn it off, add `ENABLE_DEMO: false` to `config.js`. To change the records, edit `demo-records.js`.

## Seeing the results (independent person only)

**Screening → Refresh summary & agreement** builds:

- `Summary`: each record's decisions, reasons and notes from the first two assessors and, where needed, the third; a `status`; and a `final decision`.
- `Agreement`: counts, percent agreement and Cohen's kappa for the first two assessors (with and without counting Maybe as Include), a third-assessor progress table, each assessor's workload (assigned, screened, remaining), and agreement for each assessor pair.

**Status values**

| Status | Meaning | Final decision |
|---|---|---|
| `Pending` | The first two haven't both decided yet | blank |
| `Agree: Include` / `Agree: Exclude` | First two agree | that decision |
| `Conflict: needs 3rd assessor` / `Both Maybe: needs 3rd assessor` | A third assessor is needed but none is assigned. If `(check assessor_3)` is shown, what is in `assessor_3` is invalid | blank |
| `…: awaiting 3rd assessor` | Third assessor assigned, hasn't decided | blank |
| `Resolved by 3rd: Include` / `Resolved by 3rd: Exclude` | The third assessor decided | the third's decision |
| `…: 3rd said Maybe (discuss)` | The third assessor also said Maybe. This needs a decision outside the tool | blank |
| `Check assignment` | The first two assessors are invalid | blank |

If an assessor later changes a decision so that the first two agree on Include or Exclude, the third assessor is no longer needed, the record goes back to `Agree: …`, and the third's earlier decision is ignored.

Percent agreement and kappa describe the first two assessors only. A double Maybe counts as agreement there, even though it still goes to a third assessor. With more than two assessors the pooled kappa mixes different pairs, so treat it as an overall guide and use the per-pair table for pair-level agreement.

## Updating later

- **Website:** replace the changed files in the GitHub repo. Keep your own `config.js`, which holds your web app URL.
- **Backend:** paste the new `Code.gs` into Apps Script and reload the spreadsheet. Run **Screening → 1. Set up sheets** once to add any new columns (for example `status`) without touching your data. Then **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. The URL stays the same. Choosing "New deployment" gives a different URL.
- **Check the version:** open your web app URL in a browser. It shows the deployed version (currently `"version":"assign-9"`).

## Troubleshooting: assessors see the wrong records

The spreadsheet menu runs the script **as saved**. The website runs the version **as deployed**. They can differ, so check both:

1. **What the saved script does.** Run **Screening → Check who sees which records**. The `Assignment check` tab lists how many records each assessor can see, and flags records where both assessor cells are blank (then the first two assessors see it), the assignment is invalid, or the third assessor is invalid or held back.
2. **What the website is running.** Open your web app URL. If it shows no `version`, or an older one, the deployed copy is stale: redeploy as a new version. If you used "New deployment", put the new URL in `config.js` and push it to GitHub.
3. After fixing, each assessor should **Sign out** and sign in again. Their record count should match the `Assignment check` tab.

## Keeping it properly blinded

- The independent person must **not** be one of the assessors.
- Never share the spreadsheet or the Apps Script project with an assessor, and do not make them editors of either.
- Give each assessor only their own code. Codes are 64-bit random strings and wrong guesses are delayed.
- The session code lives in the browser tab's session storage and is cleared when the tab closes or the reviewer clicks **Sign out**. Reviewers should not share a computer account while screening.
- Reviewer free text (notes, reasons) is stored as plain text, so it can never run as a spreadsheet formula.

## Limits to be aware of

- Google's normal Apps Script quotas apply. The site makes one request to load and one per decision, which is fine for typical review sizes. For very large reviews (many thousands of records) loading may take a few seconds.
- Records are held in Google Sheets, so check that is acceptable under your data-governance rules.
- Blinding here is technical (the data is never sent). It can't stop reviewers discussing records with each other.
