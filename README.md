# Week 4 Day 1 - React Components Assignment

A beginner-friendly React project built with Vite. It practices creating components, passing props, conditional rendering, and using `map()` to display lists.

## What is included?

### Task 1: Basic components
- `ProfileCard` - displays a person's photo, name, title, and location.
- `StarRating` - displays filled and empty stars.
- `PriceTag` - displays a price and an optional discount.
- `AlertBox` - displays success, warning, or error messages.
- `NavBar` - displays a brand name and navigation links.
![Basic components](https://github.com/markcliff6064/week-4-day-1-assignment/blob/57137c033291c1354732139d4a9d0eb418b6a2d3/profilecard.png)
### Task 2: Product cards
- `ProductCard` displays a product image, name, price, and rating.
- Available products have an active **Add to Cart** button.
- Unavailable products have a greyed-out image, an **Out of Stock** badge, and a disabled button.
![Product cards](https://github.com/markcliff6064/week-4-day-1-assignment/blob/57137c033291c1354732139d4a9d0eb418b6a2d3/productcards.png)
### Task 3: Team page
- `TeamPage` receives an array of team members.
- It uses `map()` to create a `MemberCard` for each person.
- The page displays the total number of team members.
![Team page](https://github.com/markcliff6064/week-4-day-1-assignment/blob/57137c033291c1354732139d4a9d0eb418b6a2d3/teammembers.png)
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

##Author
Mark Mukami
