# Output formats

## Markdown (default)
One table per stage, columns: Task | Owner | Document.

## CSV
One row per task, with a header row:

```
stage,task,owner,document
Before day one,Order laptop and accessories,IT,
Before day one,Send signed contract,HR,signed contract
```

## Spreadsheet tracker
Same columns as CSV plus `new hire`, `status` (open, done, skipped) and `link`. One row per task, not per person; copy the rows for each new hire.

## Plain list
Stage headings with one bullet per task: "Task (Owner) [document]".

Use the format the user asks for. If they will paste it into another tool, ask which tool and match its columns.
