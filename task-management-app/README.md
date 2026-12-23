# TaskFlow — Task Management App

A beginner-friendly task manager built with HTML, CSS and vanilla JavaScript. Tasks are stored in the browser using LocalStorage.

## Features

- Add, edit and delete tasks
- Mark tasks as completed
- Filter all, pending and completed tasks
- Summary counts for total, pending and completed tasks
- Persistent browser storage with LocalStorage
- Responsive layout for desktop and mobile

## Run locally

No build tools or dependencies are required.

1. Clone or download this repository.
2. Open `index.html` in your browser.

Optional: use the VS Code Live Server extension for a local development server.

## Project structure

```text
task-management-app/
├── index.html
├── style.css
├── script.js
├── README.md
├── .gitignore
└── docs/
    └── project-info.md
```

## Git practice checklist

- [ ] Initialize the repository with `git init`
- [ ] Check changes with `git status`
- [ ] Stage files with `git add .`
- [ ] Create the first commit
- [ ] Create a GitHub repository and push `main`
- [ ] Create feature branches for add, edit and delete
- [ ] Merge branches into `main`
- [ ] Create and resolve a merge conflict
- [ ] Open and merge a Pull Request on GitHub
- [ ] Add a `v1.0.0` tag and GitHub release

## Suggested branch exercises

```bash
git switch -c feature/add-task
git switch -c feature/edit-task
git switch -c feature/delete-task
```

Create one branch at a time from the updated `main` branch, make a small change, commit it, and merge it back.

## Future improvements

- Add task priorities and due dates
- Add search
- Add categories
- Add automated tests
- Containerize the app with Docker
- Build a Jenkins CI pipeline
