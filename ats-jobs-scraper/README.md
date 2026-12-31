# ATS Jobs Scraper

Collect public job listings from Greenhouse, Lever, Ashby, and Recruitee career boards. All four platforms return the same fields.

[Open ATS Jobs Scraper on Apify](https://apify.com/clearsheet-labs/ats-jobs-scraper)

## Use cases

- **Seed a niche job board.** Collect jobs matching a keyword, such as engineer, from several employers and keep the original application links.
- **Track hiring at specific companies.** Save a list of company boards and run it again later to compare open positions.
- **Build a remote-jobs list.** Set `remoteOnly` to `true`, optionally add `locationQuery`, and turn off descriptions for a smaller export.

## Input

[`input.json`](input.json):

```json
{
  "boardUrls": [
    "https://job-boards.greenhouse.io/stripe",
    "https://jobs.ashbyhq.com/linear",
    "https://jobs.lever.co/palantir"
  ],
  "keywords": [
    "engineer"
  ],
  "remoteOnly": false,
  "includeDescription": true,
  "maxJobsPerBoard": 3,
  "deduplicateJobs": true,
  "keywordMatchIn": "title"
}
```

[`input-remote.json`](input-remote.json): Collect remote jobs from all four platforms and leave out the descriptions.

You can pass full board URLs or prefixed slugs such as `greenhouse:stripe`, `lever:palantir`, `ashby:linear`, and `recruitee:bunq`. See the [Apify page](https://apify.com/clearsheet-labs/ats-jobs-scraper) for all input fields.

## Run the example

Follow the [setup steps](../README.md#quick-start), then run one of these commands from the repository root. Each command starts a separate run on your Apify account.

### Node.js

```bash
node ats-jobs-scraper/run.mjs
node ats-jobs-scraper/run.mjs ats-jobs-scraper/input-remote.json
```

### Python

```bash
python ats-jobs-scraper/run.py
python ats-jobs-scraper/run.py ats-jobs-scraper/input-remote.json
```

Both scripts save the full results as JSON and selected columns as CSV in the current directory.

### curl

```bash
curl --fail-with-body --silent --show-error --max-time 310 \
  -X POST "https://api.apify.com/v2/actors/clearsheet-labs~ats-jobs-scraper/run-sync-get-dataset-items?format=json" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  --data-binary @ats-jobs-scraper/input.json \
  -o ats-jobs-scraper-results.json
```

## Sample output

[`sample-output.json`](sample-output.json) contains 6 trimmed records. This is the first one:

```json
{
  "ats": "ashby",
  "company": "Linear",
  "title": "Senior / Staff Fullstack Engineer",
  "location": "Europe",
  "isRemote": true,
  "workplaceType": "remote",
  "department": "Product",
  "employmentType": "Full-time",
  "salaryMin": null,
  "salaryMax": null,
  "salaryCurrency": null,
  "publishedAt": "2021-04-27T20:13:45.158Z",
  "jobUrl": "https://jobs.ashbyhq.com/linear/d3bc1ced-3ce4-4086-a050-555055dbb1ff",
  "applyUrl": "https://jobs.ashbyhq.com/linear/d3bc1ced-3ce4-4086-a050-555055dbb1ff/application",
  "descriptionText": "At Linear, we're building the product development system for teams and agents. AI is fundamentally changing how software gets built, and we’re shaping the..."
}
```

These six jobs come from the nine results of the prefilled input. Descriptions are shortened to about 160 characters. Live results change over time.

## Pricing

See the [Apify page](https://apify.com/clearsheet-labs/ats-jobs-scraper) for current pricing. As a rough guide, `input.json` costs about $0.013 for 9 jobs on the Free plan, including the start fee.
