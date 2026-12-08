# PRISMS Student Research Archive

A static, responsive archive for Princeton International School of Mathematics and Science. Students browse departments, choose a project from an alphabetical list, and read its full abstract.

## Run locally

From this folder, with Python 3 installed:

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:4173 in a browser. Stop the server with Ctrl+C. Use a local server rather than double-clicking `index.html`, because the browser loads the JSON data with `fetch`.

No dependencies, installation, build step, accounts, or backend are required. To host elsewhere, upload the contents of `dist/` to any static web host. Fragment-based routes work without server rewrite rules and support direct links, refresh, and browser Back/Forward.

## Edit departments and projects

Edit **`dist/archive.json`** with a plain-text editor. This is the only content file a teacher needs to change. It has two lists:

- `departments`: department names, in the order shown on the homepage.
- `projects`: records with exactly `department`, `title`, and `abstract`.

To add a department, add its name as a quoted string in `departments`. Empty departments display a helpful message until projects are added. Department names are provisional and currently follow the supplied document. When renaming a department, update every matching project's `department` value as well.

To add a project, copy an existing record and replace all three values:

```json
{
  "department": "Biology",
  "title": "Your project title",
  "abstract": "First paragraph of the full abstract.\n\nSecond paragraph."
}
```

The department must exactly match an entry in `departments`. Titles must be unique within a department. Separate records with commas; do not leave a trailing comma after the last record. Write `\n\n` for paragraph breaks and `\"` for quotation marks inside text. The site displays content as plain text, so HTML is unnecessary.

Projects are sorted automatically by title within each department. There are no completion-date fields, filters, or pages. A title or department rename changes that project's URL. Removing a record makes its old link show a helpful not-found page.

Three illustrative records have titles beginning **“Sample project:”** and clearly identify themselves in their abstracts. Delete or replace these records with real student work when ready. They require no special flags or code changes.

After editing, validate JSON syntax with:

```sh
python3 -m json.tool dist/archive.json > /dev/null
```

Refresh the local page and check the edited department and abstract. Publish the updated `dist/` files to update your hosted site. The app checks department references, duplicate titles, and required fields when it loads; invalid data shows a load error rather than a partial archive.

## Content and design sources

- The supplied `some previous researches.docx` contributes 63 project titles and full abstracts in eight departments. Wording is retained. The first seven abstracts were formatted as one short line per Word paragraph; those layout wraps were joined into readable paragraphs and their leading “Abstract -” labels removed. Other paragraph breaks and internal line breaks are preserved. Original scientific claims have not been independently verified or rewritten.
- Three additional illustrative samples demonstrate replaceable records. They do not claim research results.
- The welcome message is the requested text. The short research-program description and burgundy design reference come from [PRISMS Research & Innovation](https://prismsus.org/academics/school-research).

`dist/index.html` is the page shell, `dist/app.js` handles rendering and navigation, and `dist/styles.css` defines the responsive design. The geometric prism and department icons are inline SVG, with no external asset or font dependencies. `.openai/hosting.json` configures private Sites hosting; it is not needed on another static host.
