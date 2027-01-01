# TaskFlow: Collaborative Sprint & Kanban Workspace

A browser-based Kanban board, built as part of my remote web development internship at SkillMe. This repository contains the Week 1 to Week 3 deliverables: the board layout, the interactive JavaScript, and saving, importing and searching tasks.
**Live demo:** https://ayantikachatterjee06.github.io/taskflow/

![TaskFlow board](screenshot.png)

## Features

### Week 1: Layout

- Three-column board: **To Do**, **In Progress** and **Done**, each with a task count
- Task cards with a title, a priority label and a due date
- Colour-coded priority labels (High, Medium, Low) styled with CSS variables
- Responsive layout: the columns stack vertically on screens narrower than 700px

### Week 2: Interactivity

- Tasks are stored in a JavaScript array, which is the single source of truth
- A `render()` function rebuilds the whole board from that array
- Add tasks with the header form (empty titles are rejected)
- Move tasks left or right between columns with buttons
- Delete tasks after a confirmation prompt
- Column counts update automatically
- One click listener on the board handles every button (event delegation)

### Week 3: Saving, importing and searching

- Tasks are saved in `localStorage` and survive a page refresh
- The app starts safely with an empty board if nothing is saved or the saved data is broken
- **Import sample tasks** fetches 5 to-dos from the JSONPlaceholder API, with an "Importing..." state and a friendly error message if the request fails
- Completed imported items go to Done, the rest to To Do
- Live search filters cards by title as you type, without changing the saved data

### Week 4: Dragging and Deployment

- Drag and drop cards between columns, with a highlighted drop target
- Keyboard-friendly buttons with visible focus styles

## Built with

- HTML5 (semantic elements such as `header`, `main`, `section` and `article`)
- CSS3: Grid for the board layout, Flexbox for the header and card details, CSS variables for the priority colours, and a media query for small screens
- JavaScript (vanilla): DOM manipulation, events, event delegation, `localStorage`, `fetch` with `async` / `await`, and `try` / `catch`

## Project structure

    taskflow/
    ├── index.html   # page structure
    ├── style.css    # layout and styling
    ├── script.js    # task data, saving, rendering and event handling
    └── README.md

## How to run

1. Download or clone this repository.
2. Open `index.html` in any modern browser.

No installation or build step is needed. The import button needs an internet connection.

## What I learned

- Keeping data in an array and redrawing the page from it
- Handling events, including event delegation for dynamically created buttons
- Saving and loading data with `localStorage`, `JSON.stringify` and `JSON.parse`
- Fetching data from a public API and handling loading and error states
- Filtering data live without changing the original list

## Roadmap

- **Week 4:** drag-and-drop, polish and deployment

## Internship

This project was built during the remote [web development internship](https://www.skill-me-intern.in/internships/full-stack-web-development?utm_source=github&utm_medium=readme&utm_campaign=project_readme) at [SkillMe](https://www.skill-me-intern.in/?utm_source=github&utm_medium=readme). Each weekly milestone was reviewed and approved by the SkillMe team.

[![SkillMe web development internship](https://img.shields.io/static/v1?label=SkillMe&message=web%20development%20internship&color=4f46e5)](https://www.skill-me-intern.in/portfolio.html?student_id=1771)

Verified Proof of Work: https://www.skill-me-intern.in/portfolio.html?student_id=1771
