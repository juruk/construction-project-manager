// githubSync.js
// GitHub-only backend: Issues -> Actions -> commit to data/store.json

const OWNER = "juruk";
const REPO = "construction-project-manager";
const BRANCH = "main";

// LOAD: чита JSON од raw GitHub
async function loadData() {
  const url = `https://raw.githubusercontent.com/${OWNER}/${REPO}/${BRANCH}/data/store.json`;
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) {
      return { projects: [], architects: [], contractors: [] };
    }
    const data = await res.json();
    return {
      projects: data.projects ?? [],
      architects: data.architects ?? [],
      contractors: data.contractors ?? [],
    };
  } catch (e) {
    console.error("loadData error:", e);
    return { projects: [], architects: [], contractors: [] };
  }
}

// SAVE: отвори Issue (label=data-update) со JSON; Action ќе го комитира
async function saveData(bundle) {
  const title = `Data Update ${new Date().toISOString()}`;
  const label = "data-update";
  const body = [
    "Автоматски генерирано барање за синхронизација.",
    "",
    "Овој issue ќе го тригерира GitHub Action кој ќе го запише JSON во `data/store.json`.",
    "",
    "```json",
    JSON.stringify(bundle, null, 2),
    "```",
  ].join("\n");

  const url = new URL(`https://github.com/${OWNER}/${REPO}/issues/new`);
  url.searchParams.set("title", title);
  url.searchParams.set("labels", label);
  url.searchParams.set("body", body);

  window.open(url.toString(), "_blank"); // Submit new issue во нов таб
}

window.GitHubSync = { loadData, saveData };
