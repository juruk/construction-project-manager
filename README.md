# Construction Project Manager with GitHub Sync

A construction project management web application with GitHub data synchronization and offline support.

## Features

- **Project Management**: Add, edit, delete construction projects  
- **Team Management**: Manage architects, supervisors, and contractors
- **GitHub Sync (no frontend secrets)**: Sync via GitHub Issues → GitHub Actions → commit to repo
- **Offline Support**: Works offline with localStorage backup
- **Cross-Device**: Data syncs across devices and browser sessions
- **Real-time Status**: Visual sync status indicator

## Setup Instructions

### 1) GitHub-only Sync (no PAT in the frontend)

This project uses a **no-secrets** architecture:
- The app’s **Save (GitHub)** opens a pre-filled **Issue** (label `data-update`) containing your data as JSON.
- A **GitHub Action** listens for such Issues and commits the JSON to `data/store.json` in this repo.
- The app **loads** data from `data/store.json` (raw GitHub). No Personal Access Token (PAT) is embedded in the browser.

**Steps:**
1. **Create a label** in this repo (one-time):  
   Go to **Issues → Labels → New label** → Name: `data-update`.

2. **Ensure the workflow exists** (path):  
   ```
   .github/workflows/data_sync.yml
   ```
   The workflow should:
   - Trigger on `issues` with label `data-update`
   - Parse the JSON block from the Issue body
   - Write it to `data/store.json`
   - Commit the change via `github-actions[bot]`
   - Comment success and close the Issue

3. **Seed initial data** (optional but recommended):  
   Create `data/store.json` with the following structure:
   ```json
   {
     "projects": [],
     "architects": [],
     "contractors": []
   }
   ```

4. **Use the app**:
   - **Refresh** to load the latest data from `data/store.json`
   - Make edits in the UI
   - Click **Save (GitHub)** → a new browser tab opens with the pre-filled Issue
   - Click **Submit new issue**
   - Wait for the Action to finish (usually <1 min)
   - Click **Refresh** in the app to load the updated data

> Tip: This flow requires that collaborators have permission to open Issues in the repository.

### 2) Access the Application

Production (GitHub Pages):  
**https://juruk.github.io/construction-project-manager/**

## How It Works

### Data Storage Priority
1. **GitHub repo file `data/store.json`** — source of truth shared by all users
2. **localStorage** — offline cache & fallback

### Sync Flow
- **Manual save**: The app opens a GitHub Issue (label `data-update`) with a JSON code block
- **GitHub Action**: Commits that JSON to `data/store.json`
- **Refresh**: The app fetches from raw GitHub and updates the UI
- **Status indicator**: Shows sync status (Synced, Syncing, Error, Offline)

### Offline Support
- **Full functionality**: CRUD works offline (local state/localStorage)
- **Auto-reconnect**: When back online, use **Save (GitHub)** + **Refresh**
- **Visual feedback**: Clear indication of offline/online status

## Usage

1. **Add Items**: Use the "Add" buttons to create new projects, architects, etc.
2. **Edit/Delete**: Use card buttons to modify or remove items
3. **View Dashboard**: See overview statistics of all data
4. **Save (GitHub)**: Opens the Issue to persist data into the repo
5. **Refresh**: Loads the newly committed data from `data/store.json`

## Technical Details

- **Frontend**: Pure HTML, CSS, JavaScript
- **Storage**: `data/store.json` in the GitHub repo (primary) + localStorage fallback
- **Authentication in frontend**: **None** — no PAT embedded in client code
- **Write path**: GitHub Issues (label `data-update`) → GitHub Actions → commit to `data/store.json`
- **Responsive**: Works on desktop and mobile devices

## Troubleshooting

### Sync Issues
- **Issue not triggering the Action**: Ensure the Issue has label **`data-update`**.
- **Action fails to parse data**: Make sure the Issue body contains a fenced code block:
  
````
```json
{ ... valid JSON ... }
```
````

- **No changes committed**: Verify `data_sync.yml` exists and the workflow has `contents: write` permission.
- **Refresh not showing updates**: Wait for the Action to complete, then click **Refresh**.

### Data Recovery
- **localStorage**: The browser keeps a local copy if you edited while offline
- **Git history**: The repo contains historical versions of `data/store.json`
- **Manual merge**: If needed, you can manually edit `data/store.json` via PR

## Security

- **No PAT in frontend**. All write operations happen server-side via GitHub Actions.
- Users need GitHub access to open Issues in this repository; Actions perform the commit as `github-actions[bot]`.

---

*Built with reliability and simplicity in mind for construction project management.*
