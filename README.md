# TaskFlow: Collaborative Sprint & Kanban Workspace

A browser-based Kanban board, built as part of my remote web development internship at SkillMe. This repository contains the Week 1 deliverable: the static board layout, built with HTML and CSS.

## Features (Week 1)

- Three-column board: **To Do**, **In Progress** and **Done**, each with a task count
- Six sample task cards, each with a title, a priority label and a due date
- Colour-coded priority labels (High, Medium, Low) styled with CSS variables
- Add-task form in the header with a title input, a priority dropdown and a button (not functional yet)
- Responsive layout: the columns stack vertically on screens narrower than 700px
- Semantic HTML with no inline styles

## Built with

- HTML5 (semantic elements such as `header`, `main`, `section` and `article`)
- CSS3: Grid for the board layout, Flexbox for the header and card details, CSS variables for the priority colours, and a media query for small screens

## Project structure

    taskflow/
    ├── index.html   # page structure
    ├── style.css    # layout and styling
    ├── script.js    # empty for now, used from Week 2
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

## Roadmap

- **Week 2:** add, move and delete tasks with JavaScript
- **Week 3:** save tasks with localStorage and import starter data from an API
- **Week 4:** drag-and-drop, polish and deployment