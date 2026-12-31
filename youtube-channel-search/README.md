# YouTube Channel Search

Search YouTube for channels by keyword. Each result includes subscriber, video, and view counts, along with public information from the channel's About page.

[Open YouTube Channel Search on Apify](https://apify.com/clearsheet-labs/youtube-channel-search)

## Use cases

- **Find creators for a partnership.** Search for your product category and set a minimum and maximum subscriber count to build a shortlist.
- **Compare channels in a niche.** Export several search queries to a spreadsheet and sort the channels by subscribers, videos, or views.
- **Add channel details to a research list.** Keep `enrichChannelAbout` enabled to collect each channel's country, description, and public website and social links.

## Input

[`input.json`](input.json):

```json
{
  "queries": [
    "home cooking",
    "personal finance"
  ],
  "maxChannelsPerQuery": 3,
  "enrichChannelAbout": true,
  "language": "en",
  "country": "US",
  "deduplicateChannels": true,
  "minSubscribers": 10000
}
```

[`input-mid-size.json`](input-mid-size.json): Find mid-sized cooking channels with 10,000 to 500,000 subscribers.

The Actor processes channels concurrently, so results may arrive out of order. By default, a channel found by more than one query is saved only once. See the [Apify page](https://apify.com/clearsheet-labs/youtube-channel-search) for all input fields.

## Run the example

Follow the [setup steps](../README.md#quick-start), then run one of these commands from the repository root. Each command starts a separate run on your Apify account.

### Node.js

```bash
node youtube-channel-search/run.mjs
node youtube-channel-search/run.mjs youtube-channel-search/input-mid-size.json
```

### Python

```bash
python youtube-channel-search/run.py
python youtube-channel-search/run.py youtube-channel-search/input-mid-size.json
```

Both scripts save the full results as JSON and selected columns as CSV in the current directory.

### curl

```bash
curl --fail-with-body --silent --show-error --max-time 310 \
  -X POST "https://api.apify.com/v2/actors/clearsheet-labs~youtube-channel-search/run-sync-get-dataset-items?format=json" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  --data-binary @youtube-channel-search/input.json \
  -o youtube-channel-search-results.json
```

## Sample output

[`sample-output.json`](sample-output.json) contains 6 trimmed records. This is the first one:

```json
{
  "query": "personal finance",
  "rank": 2,
  "channelName": "Personal Finance with Leila - Debt Over It",
  "channelUrl": "https://www.youtube.com/channel/UCMw07uiVxGULqePlrOZnx9A",
  "subscriberCount": 70400,
  "videoCount": 1290,
  "viewCount": 17140055,
  "country": "United States",
  "joinedDate": "2019-12-04",
  "publicEmails": []
}
```

This sample comes from the six-channel prefilled input and keeps the names and links of the public channels. A personal email address was removed. Live results change over time.

## Pricing

See the [Apify page](https://apify.com/clearsheet-labs/youtube-channel-search) for current pricing. As a rough guide, `input.json` costs about $0.018 for 6 channels on the Free plan, including the start fee.
