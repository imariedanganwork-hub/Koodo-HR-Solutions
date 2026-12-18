# Koodo HR Solutions: Employee Management
A responsive employee management page for an HR company. It loads employee data from an external API and lets users search and filter the directory. Designed in Figma and built with HTML, CSS and JavaScript.

https://www.figma.com/design/f94gSPBQU6kMd0g9ItjU3J/Koodo-HR-Solutions?node-id=0-1&t=I5eQfO2L86iVV19b-1

<img width="1728" height="877" alt="Employees" src="https://github.com/user-attachments/assets/0dcb05b3-bbfe-4bc1-96a0-20d20e13c1e5" />

<img width="1736" height="881" alt="AddEmployee" src="https://github.com/user-attachments/assets/998c4ecd-b630-46af-80ba-296f2500ff75" />


## Features

- Employee directory loaded from an external API
- Summary cards (total, active, on leave, departments) calculated from the data
- Search by name, email or position
- Department and status filters that work together with the search
- Loading state while data is fetched, and an error message if the request fails
- Responsive layout for desktop, tablet and mobile
- **Create:** add a new employee with a validated form (name, email, phone, department, position, salary)
- **Read:** view an employee's full details in a popup
- **Update:** edit an employee using the same form, pre-filled with their details
- **Delete:** remove an employee after a confirmation prompt
- Summary cards and the "X of Y employees" label update after every change
- Interactive hover and active/click states for buttons and table rows

## Technologies

- HTML5
- CSS3 (variables, flexbox, grid, media queries, pseudo-classes, transitions)
- JavaScript (async/await, fetch, array methods)
- Git and GitHub
- Figma (design)

## API

Employee data comes from [DummyJSON](https://dummyjson.com/users).
The API has no employee status, so the status is generated from each user's
id for demonstration purposes.

## How to run

1. Clone the repository: `git clone https://github.com/imariedanganwork-hub/Koodo-HR-Solutions.git`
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
| Forms and validation | `<dialog>` form with `required` and `type="email"`, read with `FormData`/`form.elements` |
| CRUD operations | `unshift` (create), `find` + `Object.assign` (update), `filter` (delete) |
| Event delegation | One click listener on the table body for the view, edit and delete buttons |
| Custom data attributes | `data-action` and `data-id` on the action buttons |

## What I learned

- How `async`/`await` works with external APIs and error handling
- Turning a Figma design into responsive CSS with clear interactive feedback (hover and click states)
- Building full CRUD operations (Create, Read, Update, Delete) in memory using JavaScript array methods, `<dialog>` forms, and event delegation

## Future improvements

- Save changes with localStorage or a backend, so they survive a page refresh
- Sorting by column
- Pagination
- Advanced form validation (for example phone number format)

## Known limitations

- Changes (add, edit, delete) are kept in memory only. Refreshing the page reloads the original 10 employees from the API.
- The API has no status or salary, so these are generated for demonstration. New employees start as "Active".

## Author

I-Marie Dangan | https://github.com/imariedanganwork-hub/Koodo-HR-Solutions
