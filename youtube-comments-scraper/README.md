# YouTube Comments Scraper

Collect public comments from YouTube videos and Shorts, sorted by top comments or newest first. You can include replies, which refer to their parent comment through `parentCommentId`.

[Open YouTube Comments Scraper on Apify](https://apify.com/clearsheet-labs/youtube-comments-scraper)

## Use cases

- **Find recurring viewer questions.** Export comments from your videos and group the questions to plan follow-up content or update a description.
- **Review reaction to a new upload.** Collect the newest comments after publishing and look at comments with the most likes.
- **Analyze discussion threads.** Enable `includeReplies` and match each reply's `parentCommentId` to the `commentId` of the original comment.

## Input

[`input.json`](input.json):

```json
{
  "videoUrls": [
    "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  ],
  "maxCommentsPerVideo": 10,
  "sortBy": "top",
  "includeReplies": true,
  "maxRepliesPerComment": 3
}
```

[`input-newest.json`](input-newest.json): Collect the five newest top-level comments, without replies.

`maxCommentsPerVideo` counts replies as well as top-level comments. The full JSON results include author details; the CSV export leaves author fields out. See the [Apify page](https://apify.com/clearsheet-labs/youtube-comments-scraper) for all input fields.

## Run the example

Follow the [setup steps](../README.md#quick-start), then run one of these commands from the repository root. Each command starts a separate run on your Apify account.

### Node.js

```bash
node youtube-comments-scraper/run.mjs
node youtube-comments-scraper/run.mjs youtube-comments-scraper/input-newest.json
```

### Python

```bash
python youtube-comments-scraper/run.py
python youtube-comments-scraper/run.py youtube-comments-scraper/input-newest.json
```

Both scripts save the full results as JSON and selected columns as CSV in the current directory.

### curl

```bash
curl --fail-with-body --silent --show-error --max-time 310 \
  -X POST "https://api.apify.com/v2/actors/clearsheet-labs~youtube-comments-scraper/run-sync-get-dataset-items?format=json" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  --data-binary @youtube-comments-scraper/input.json \
  -o youtube-comments-scraper-results.json
```

## Sample output

[`sample-output.json`](sample-output.json) contains 7 trimmed records. This is the first one:

```json
{
  "commentId": "comment-1",
  "parentCommentId": null,
  "isReply": false,
  "videoId": "dQw4w9WgXcQ",
  "author": "@user-1",
  "text": "I Rick rolled my entire French class because we had to study a city in France and make a quiz about it as well as a presentation, I decided to make a Kahoot quiz because it’s very easy. I put a link in to this saying it’s the kahoot link. The teacher needless to say got very very mad. As well as my classmates asking who rick rolls in 2019",
  "likeCount": 113000,
  "replyCount": 808,
  "publishedTimeText": "7 years ago (edited)",
  "isCreatorHearted": false
}
```

These seven comments are from the prefilled input. Author handles, channel links, avatars, and original comment IDs have been removed or replaced with placeholders. The placeholders preserve the links between comments and replies. Live results change over time.

## Pricing

See the [Apify page](https://apify.com/clearsheet-labs/youtube-comments-scraper) for current pricing. As a rough guide, `input.json` costs about $0.020 for 10 comments on the Free plan, including the start fee.
