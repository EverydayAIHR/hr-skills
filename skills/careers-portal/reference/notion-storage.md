# Keeping applications and CVs in Notion

The portal stays on Lovable. Only **where applications and CVs are kept** changes: instead of Lovable Cloud's private storage, each application becomes a row in an **Applications** database in the company's own Notion, with the CV attached. HR reviews candidates on a Notion board, or asks the assistant through the Notion connector.

Offer this only when the user already uses Notion. Everyone else keeps the default (Lovable Cloud).

## How it works

```
Candidate ──> Careers portal (Lovable) ──> submit-application (server function, holds the Notion key)
                    │                                │
            jobs from Lovable Cloud          1. upload CV to Notion
                                             2. add a row to "Applications" with the CV attached
```

- Jobs stay in Lovable Cloud. The page reads them there, quickly and safely.
- The Notion key lives only in Lovable's secrets. The browser never sees it.
- Nothing about the application is stored in Lovable Cloud.

## Limits to tell the user

| | Notion free plan |
|---|---|
| Size of one CV | 5 MB (the portal already enforces 5 MB) |
| Total file storage | 512 MB for the whole workspace, shared with everything else in it |
| When storage is full | New uploads stop. Delete old applications on the retention schedule (below) |

Plans change: check Notion's current limits page if a number matters to the user.

## Setup (the user does the clicks; you guide one step at a time)

1. **Create the Applications database** in a private page, for example "Hiring (private)", never inside a page that is or will be published. With the Notion connector you can create it; otherwise give the user this list of properties, with exactly these names and types:

   | Property | Type |
   |---|---|
   | Name | Title |
   | Email | Email |
   | Phone | Phone |
   | Job | Text |
   | Job ID | Text |
   | Application ID | Text |
   | Status | Select: New, Reviewed, Shortlisted, Rejected, Hired |
   | Consent | Checkbox |
   | Consent text | Text |
   | Cover note | Text |
   | Applied on | Date |
   | CV | Files & media |

   Suggest a Board view grouped by Status, so HR can drag candidates along.

2. **Create a Notion connection for the portal.** The user opens Notion's integrations page (Settings → Connections → Develop or manage integrations), creates a new **internal** integration named "Careers portal" for their workspace, gives it **Read content, Update content and Insert content**, and copies its secret. They must not paste the secret into the chat.
3. **Give that connection access to the Applications database only.** On the database: ••• → Connections → add "Careers portal". Not the parent page, not the workspace.
4. **Add two secrets in Lovable** (the user types them into Lovable's secret form, not the chat): `NOTION_API_KEY` (the secret from step 2) and `NOTION_DATABASE_ID` (the database's ID, the long code in its link before `?v=`).
5. **Ask Lovable to deploy the server function** in `portal/supabase/functions/submit-application/index.ts`, unchanged, and set `settings.cv_storage = 'notion'`.
6. **Test** with one application and a small PDF. Check the row appears with the CV attached, then delete the test row.

## The Notion checklist (run with the self-check)

`check-portal.sql` can't see Notion. Before publishing, and after any change, confirm each of these and show the user the result:

| Check | How | Must be |
|---|---|---|
| The Applications database isn't public | Open the database (or the page that holds it) → Share → Publish. Check every parent page too: publishing a page publishes everything under it | Not published, at any level |
| "Anyone with the link" is off | Share → General access | Only people invited |
| The portal's connection reaches only this database | Notion → Settings → Connections → Careers portal → access | Applications database only |
| The CV property exists and is Files & media | Fetch the database with the Notion connector | Present |
| A test application arrived with its CV | Search the database for the test row | Row and file present; then delete it |

With the Notion connector you can fetch the database and its parent to check the structure. If you can't confirm publishing from the connector, ask the user to check the Publish tab and tell you what it shows. Don't assume.

## Everyday use through the Notion connector

- "Who applied for the driver role?" → query Applications where Job is the role. List name, date, status and a link to the row. Read-only.
- "Shortlist Aisha" → show the row and the change, wait for yes, then set Status. A write.
- Read a CV only when the user asks about that candidate. Don't copy CV contents into other pages.
- **Retention.** Monthly, or when the user asks: list applications whose "Applied on" is older than the retention period, show the count and names, and after a clear yes, delete them (move them to Trash). Deleted pages sit in Notion's Trash for a time before they're removed for good; mention it, and offer to empty those items from Trash if the user wants them gone straight away.

## If something goes wrong

- **"Your application wasn't sent"** on the page: read the function logs in Lovable. Common causes: a wrong database ID, the connection not added to the database, a renamed property, or storage full.
- **Uploaded files must be attached within an hour** or Notion discards them. The function attaches straight away, so this only matters if it failed halfway; the candidate can apply again.
- **Renaming a property** in Notion breaks the function. Keep the names in the table above.
