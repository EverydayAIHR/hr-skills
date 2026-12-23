# Notion layout for an onboarding agent

Two databases, linked. Keep them in a private page that is never published (publishing a page publishes everything under it), and give the agent access to these two databases only.

## Onboardings (one row per new hire)

| Property | Type | Notes |
|---|---|---|
| Name | Title | "Priya, Backend Developer" |
| Start date | Date | Every due date counts from it |
| Manager | Person or Text | |
| Buddy | Person or Text | |
| Country | Select | Drives the country items |
| Work mode | Select | On site, Remote, Hybrid |
| Status | Status | Planning, Before start, Onboarding, Closed |
| Tasks | Relation → Onboarding tasks | |
| Agent notes | Text | What the agent asked, of whom, when |

## Onboarding tasks (one row per task)

| Property | Type | Notes |
|---|---|---|
| Task | Title | Verb first |
| Onboarding | Relation → Onboardings | |
| Stage | Select | Before day one, Day one, First week, First 30 days, 60 days, 90 days |
| Owner | Select or Person | Exactly one |
| Offset days | Number | From the start date; negative before day one |
| Due | Date | Start date + offset |
| Document | Text or URL | A link, not the file itself, if the document is sensitive |
| Status | Status | Open, Done, Skipped |
| Skip reason | Text | Required when skipped |

## Views worth making

- **Overdue:** Tasks where Due is before today and Status is Open, grouped by Owner.
- **This week:** Tasks due in the next 7 days.
- **By hire:** Tasks grouped by Onboarding, sorted by Due.

Don't store ID numbers, bank details, health information or home addresses in either database.
