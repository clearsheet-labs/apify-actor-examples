# ClearSheet Labs Apify Actor examples

These examples call five ClearSheet Labs Actors on [Apify](https://apify.com) from Node.js, Python, or curl. The Node.js and Python scripts save the results as JSON and CSV. Each folder includes input files and a trimmed sample from a local run.

| Actor | Use case | Examples |
| --- | --- | --- |
| [YouTube Channel Search](https://apify.com/clearsheet-labs/youtube-channel-search) | Find YouTube channels on a topic and filter them by subscriber count. | [youtube-channel-search](youtube-channel-search/README.md) |
| [ATS Jobs Scraper](https://apify.com/clearsheet-labs/ats-jobs-scraper) | Collect job listings from Greenhouse, Lever, Ashby, and Recruitee in one format. | [ats-jobs-scraper](ats-jobs-scraper/README.md) |
| [Website Contact and Tech Scraper](https://apify.com/clearsheet-labs/website-contact-tech-scraper) | Collect public company contact details, social profiles, and detected website technologies. | [website-contact-tech-scraper](website-contact-tech-scraper/README.md) |
| [YouTube Comments Scraper](https://apify.com/clearsheet-labs/youtube-comments-scraper) | Export comments and replies from YouTube videos and Shorts. | [youtube-comments-scraper](youtube-comments-scraper/README.md) |
| [Image Compressor and Converter](https://apify.com/clearsheet-labs/image-compressor-converter) | Compress website and product images and convert them to WebP, AVIF, JPEG, or PNG. | [image-compressor-converter](image-compressor-converter/README.md) |

## Quick start

1. Sign in to Apify or [create an Apify account](https://console.apify.com/sign-up).
2. Create an API token in [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations). In bash or zsh, run the following command, paste the token, and press Enter. The token will not be displayed.

```bash
read -rs APIFY_TOKEN && export APIFY_TOKEN
```

The scripts read the token from `APIFY_TOKEN`. Keep it out of source files and version control.

3. Install the client for your language from the repository root:

```bash
# Node.js 22.15 or later
npm install

# Python 3.11 or later
python -m pip install -r requirements.txt
```

4. Run an example:

```bash
node youtube-channel-search/run.mjs
python youtube-channel-search/run.py
```

Each command starts a separate run. Edit a folder's `input.json` to change its input, or pass another input file as the first argument. The curl examples need no package installation and use the [synchronous Apify endpoint](https://docs.apify.com/api/v2/actor-run-sync-get-dataset-items-post). That endpoint returns an error if the run takes longer than 300 seconds, so use Node.js or Python for larger runs.

## Pricing

Runs are billed to your own Apify account. See the Apify page for current pricing; each Actor folder gives an approximate cost for its default example.

## Data

The samples were collected on December 31, 2026. They omit some fields and personal details, and comment authors are replaced with placeholders. Your own runs return full records, which may include personal information. Handle those results according to applicable privacy laws and the terms of the sites you collect from.

## License

The code and documentation are released under the [MIT License](LICENSE). Third-party data in the samples remains subject to its original rights.
