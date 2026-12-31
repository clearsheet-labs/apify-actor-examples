import csv
import json
import os
import sys
from pathlib import Path

from apify_client import ApifyClient


def csv_cell(value):
    if value is None:
        return ""
    text = "; ".join(str(v) for v in value) if isinstance(value, list) else str(value)
    # Keep spreadsheet apps from treating text as a formula.
    if isinstance(value, str) and text.startswith(("=", "+", "-", "@", "\t", "\r")):
        return "'" + text
    return text


def main():
    token = os.environ.get("APIFY_TOKEN")
    if not token:
        sys.exit("Set the APIFY_TOKEN environment variable first.")

    here = Path(__file__).resolve().parent
    input_path = here / "input.json"
    if len(sys.argv) > 1:
        input_path = Path(sys.argv[1])
        if not input_path.exists():
            input_path = here / sys.argv[1]
    run_input = json.loads(input_path.read_text(encoding="utf-8"))

    client = ApifyClient(token=token)
    run = client.actor("clearsheet-labs/youtube-channel-search").call(run_input=run_input)
    if run is None:
        sys.exit("Actor run was not found.")
    if run.status != "SUCCEEDED":
        sys.exit(f"Actor run {run.id} ended with status {run.status}.")

    items = list(client.dataset(run.default_dataset_id).iterate_items())
    Path("youtube-channel-search-results.json").write_text(
        json.dumps(items, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    columns = ["channelName", "channelUrl", "subscriberCount", "videoCount", "viewCount", "country", "query"]
    with open("youtube-channel-search-results.csv", "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(columns)
        for item in items:
            writer.writerow([csv_cell(item.get(column)) for column in columns])
    print(f"Saved {len(items)} results to youtube-channel-search-results.json and youtube-channel-search-results.csv.")


if __name__ == "__main__":
    main()
