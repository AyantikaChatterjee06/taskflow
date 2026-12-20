# TaskFlow: Collaborative Sprint & Kanban Workspace

A browser-based Kanban board, built as part of my remote web development internship at SkillMe. This repository contains the Week 1 and Week 2 deliverables: the board layout (HTML and CSS) and the JavaScript that makes it interactive.

## Features

### Week 1: Layout

- Three-column board: **To Do**, **In Progress** and **Done**, each with a task count
- Task cards with a title, a priority label and a due date
- Colour-coded priority labels (High, Medium, Low) styled with CSS variables
- Add-task form in the header with a title input, a priority dropdown and a button
- Responsive layout: the columns stack vertically on screens narrower than 700px
- Semantic HTML with no inline styles

### Week 2: Interactivity

- Tasks are stored in a JavaScript array, which is the single source of truth
- A `render()` function rebuilds the whole board from that array
- Add tasks with the header form (empty titles are rejected)
- Move tasks left or right between columns with buttons
- Delete tasks after a confirmation prompt
- Column counts update automatically
- One click listener on the board handles every button (event delegation)

## Built with

- HTML5 (semantic elements such as `header`, `main`, `section` and `article`)
- CSS3: Grid for the board layout, Flexbox for the header and card details, CSS variables for the priority colours, and a media query for small screens
- JavaScript (vanilla): DOM manipulation, form events and event delegation

## Project structure

    taskflow/
    ├── index.html   # page structure
    ├── style.css    # layout and styling
    ├── script.js    # task data, render() and event handling
    └── README.md

## How to run

1. Download or clone this repository.
2. Open `index.html` in any modern browser.

No installation or build step is needed.

## What I learned

- Structuring a page with semantic HTML and sensible class names
- Building side-by-side columns with CSS Grid
- Styling one reusable card component that every task shares
- Using CSS variables to manage colours in one place
- Making a layout responsive with a media query
- Keeping data in an array and redrawing the page from it
- Handling events, including event delegation for dynamically created buttons

## Roadmap

- **Week 3:** save tasks with localStorage and import starter data from an API
- **Week 4:** drag-and-drop, polish and deployment