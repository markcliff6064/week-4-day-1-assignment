# Week 4 Day 1 - React Components Assignment

A beginner-friendly React project built with Vite. It practices creating components, passing props, conditional rendering, and using `map()` to display lists.

## What is included?

### Task 1: Basic components
- `ProfileCard` - displays a person's photo, name, title, and location.
- `StarRating` - displays filled and empty stars.
- `PriceTag` - displays a price and an optional discount.
- `AlertBox` - displays success, warning, or error messages.
- `NavBar` - displays a brand name and navigation links.

### Task 2: Product cards
- `ProductCard` displays a product image, name, price, and rating.
- Available products have an active **Add to Cart** button.
- Unavailable products have a greyed-out image, an **Out of Stock** badge, and a disabled button.

### Task 3: Team page
- `TeamPage` receives an array of team members.
- It uses `map()` to create a `MemberCard` for each person.
- The page displays the total number of team members.

## Requirements

Install Node.js (which includes npm).

## How to run the project

1. Download and extract the project folder.
2. Open the folder in Visual Studio Code.
3. Open the terminal in VS Code.
4. Install the project packages:

   ```bash
   npm install
   ```

5. Start the Vite development server:

   ```bash
   npm run dev
   ```

6. Open the local address shown in the terminal, usually `http://localhost:5173`.

## Project structure

```text
week-4-day-1-assignment/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    └── components/
        ├── AlertBox.jsx
        ├── MemberCard.jsx
        ├── NavBar.jsx
        ├── PriceTag.jsx
        ├── ProductCard.jsx
        ├── ProfileCard.jsx
        ├── StarRating.jsx
        └── TeamPage.jsx
```

## Concepts practiced

- Creating and importing React components.
- Passing information into components using props.
- Setting default prop values.
- Using `children` to display content inside a component.
- Conditional rendering with `&&` and the ternary operator.
- Rendering arrays with `map()` and adding a `key`.
- Reusing one component inside another component.
- Basic CSS Grid and responsive styling.

## Notes

- The star rating is display-only. The interactive bonus challenge using `useState` has not been added, so the main assignment stays focused on today's topic.
- Product and profile images are loaded from external image services, so an internet connection is needed to see them.
