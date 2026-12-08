# Koodo HR Solutions: Employee Management
A responsive employee management page for an HR company. It loads employee data from an external API and lets users search and filter the directory. Designed in Figma and built with HTML, CSS and JavaScript.

https://www.figma.com/design/f94gSPBQU6kMd0g9ItjU3J/Koodo-HR-Solutions?node-id=0-1&t=I5eQfO2L86iVV19b-1

<img width="1728" height="877" alt="Employees" src="https://github.com/user-attachments/assets/0dcb05b3-bbfe-4bc1-96a0-20d20e13c1e5" />

## Features

- Employee directory loaded from an external API
- Summary cards (total, active, on leave, departments) calculated from the data
- Search by name, email or position
- Department and status filters that work together with the search
- Loading state while data is fetched, and an error message if the request fails
- Responsive layout for desktop, tablet and mobile

## Technologies

- HTML5
- CSS3 (variables, flexbox, grid, media queries)
- JavaScript (async/await, fetch, array methods)
- Git and GitHub
- Figma (design)

## API

Employee data comes from [DummyJSON](https://dummyjson.com/users).
The API has no employee status, so the status is generated from each user's
id for demonstration purposes.

## How to run

1. Clone the repository:
   ```
   git clone [[https://github.com/your-username/koodo-hr.git](https://github.com/imariedanganwork-hub/final-project-web-dev-redi.git)
   ```](https://github.com/imariedanganwork-hub/final-project-web-dev-redi.git)
2. Open the folder in VS Code.
3. Start it with the Live Server extension (right-click `index.html`,
   then "Open with Live Server"), or open `index.html` in your browser.

An internet connection is needed to load the data and the font.

## Project structure

```
koodo-hr/
├── index.html
├── styles.css
├── script.js
└── images/
```

## JavaScript concepts used

| Concept | Where |
|---|---|
| Array methods (`map`, `filter`, `reduce`) | Reshaping data, filtering the table, counting statuses |
| Async programming | `async`/`await` with `fetch` in `loadEmployees` |
| DOM manipulation | Rendering table rows, updating the summary cards |
| Event handling | Search input and filter dropdowns |
| Error handling | `try`/`catch` and a loading state for API requests |

## What I learned

- How async/await works, turning a Figma design into responsive CSS.

## Future improvements

- Sorting by column
- Saving changes with localStorage
- Add, edit and delete employees
- Pagination

## Author

I-Marie Dangan | https://github.com/imariedanganwork-hub/final-project-web-dev-redi.git
