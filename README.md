# My Notes App

My Notes App is a lightweight note-taking project built with plain HTML, CSS, and JavaScript. It lets you create note cards, enter a title and description, and save the note data to a local `json-server` backend.

## Features

- Add new note cards dynamically
- Enter a title and description for each note
- Save notes to a local API endpoint
- Delete notes from the page
- Responsive grid layout for displaying notes

## Tech Stack

- HTML5
- CSS3
- JavaScript (Vanilla)
- `json-server`
- Remix Icon CDN

## Project Structure

- `index.html` - Main page structure
- `style.css` - App styling and layout
- `script.js` - Dynamic note creation and API requests
- `db.json` - Local JSON database used by `json-server`

## Requirements

- Node.js installed on your machine
- A browser to open the app

## Getting Started

1. Open the project folder in your editor.
2. Start the local JSON server from the project root:

   ```bash
   npx json-server --watch db.json --port 3000
   ```

3. Open `index.html` in your browser.

If you already have `json-server` installed globally, you can also run:

```bash
json-server --watch db.json --port 3000
```

## How It Works

- Click `+ Add Note` to create a new note card.
- Type a title and description into the fields.
- Click the save button to send the note to `http://localhost:3000/users`.
- Click the delete button to remove the note card from the page.

## Data

The `db.json` file acts as the local data source for `json-server`. It currently contains a `users` collection with sample note data.

## Notes

- Saved notes are posted to the local backend, but the app does not currently load saved notes back onto the page on refresh.
- Deleting a note removes it from the UI, but it does not delete the record from the JSON server.

## Possible Improvements

- Load existing notes from the API when the page opens
- Add edit functionality
- Persist deletions to the backend
- Store each note independently and avoid relying on the first matching input fields

