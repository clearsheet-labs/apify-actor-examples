# Website Contact and Tech Scraper

Read a list of company websites and get one record per site with public email addresses, phone numbers, social profiles, detected technologies, and email provider information.

[Open Website Contact and Tech Scraper on Apify](https://apify.com/clearsheet-labs/website-contact-tech-scraper)

## Use cases

- **Fill in missing CRM fields.** Start with a list of company domains and collect general contact emails and social profiles.
- **Research companies in a market.** Compare the ecommerce platforms, content management systems, and analytics tools detected on their websites.
- **Check a company's email configuration.** Use the public MX, SPF, and DMARC records to see which email provider the company uses. The Actor does not verify individual mailboxes.

## Input

[`input.json`](input.json):

```json
{
  "urls": [
    "allbirds.com",
    "stripe.com",
    "mailerlite.com",
    "linear.app",
    "mozilla.org",
    "buffer.com"
  ],
  "maxPagesPerSite": 3,
  "includeDnsEmailCheck": true,
  "includeTechStack": true
}
```

[`input-email-only.json`](input-email-only.json): Save only websites where the Actor finds a public email, without collecting the tech stack or DNS records.

Follow privacy and anti-spam laws when using the results. See the [Apify page](https://apify.com/clearsheet-labs/website-contact-tech-scraper) for all input fields.

## Run the example

Follow the [setup steps](../README.md#quick-start), then run one of these commands from the repository root. Each command starts a separate run on your Apify account.

### Node.js

```bash
node website-contact-tech-scraper/run.mjs
node website-contact-tech-scraper/run.mjs website-contact-tech-scraper/input-email-only.json
```

### Python

```bash
python website-contact-tech-scraper/run.py
python website-contact-tech-scraper/run.py website-contact-tech-scraper/input-email-only.json
```

Both scripts save the full results as JSON and selected columns as CSV in the current directory.

### curl

```bash
curl --fail-with-body --silent --show-error --max-time 310 \
  -X POST "https://api.apify.com/v2/actors/clearsheet-labs~website-contact-tech-scraper/run-sync-get-dataset-items?format=json" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  --data-binary @website-contact-tech-scraper/input.json \
  -o website-contact-tech-scraper-results.json
```

## Sample output

[`sample-output.json`](sample-output.json) contains 6 trimmed records. This is the first one:

```json
{
  "domain": "allbirds.com",
  "finalUrl": "https://www.allbirds.com/",
  "status": "ok",
  "companyName": "Allbirds",
  "emails": [
    "help@allbirds.com"
  ],
  "socialLinks": {
    "twitter": [
      "https://x.com/allbirds"
    ],
    "instagram": [
      "https://instagram.com/allbirds"
    ]
  },
  "technologies": [
    "Cloudflare",
    "Shopify",
    "Google Tag Manager",
    "OneTrust"
  ],
  "emailProvider": "Microsoft 365",
  "pagesCrawled": 3
}
```

These six records are from a local run of `input.json`. All email addresses shown are company or department addresses published on those companies' websites. Phone numbers and other fields are omitted. Live results change over time.

## Pricing

See the [Apify page](https://apify.com/clearsheet-labs/website-contact-tech-scraper) for current pricing. As a rough guide, `input.json` costs about $0.012 for 6 websites on the Free plan, including the start fee.
