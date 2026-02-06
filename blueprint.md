# Blueprint for "What to Eat Today?" Food Recommendation App

## Project Overview
This project is a simple web application that recommends a random food item to the user. It features a modern, clean design with light and dark mode toggling. When the "메뉴 추천" (Menu Recommendation) button is clicked, it displays a randomly selected food name and a corresponding image.

## Style, Design, and Features
-   **Food Recommendation:** Users can click a button to get a random food recommendation from a predefined list.
-   **Dynamic Image Display:** An image corresponding to the recommended food is fetched and displayed.
-   **Theme Switching:** Users can toggle between a light and dark mode for a personalized viewing experience.
-   **Modern CSS:**
    -   Utilizes CSS variables for easy theming (light/dark mode).
    -   Employs Flexbox for responsive and centered layouts.
    -   Includes smooth transitions for background and text color changes.
    -   Features subtle box-shadows for depth on containers and buttons.
    -   Uses the 'Nunito' font for a clean, modern aesthetic.
-   **Mobile Responsiveness:** The layout is designed to adapt to various screen sizes.
-   **Interactive UI:** The button provides visual feedback on hover and click.

## Current Changes Plan

### Objective
Implement the initial version of the food recommendation website with core functionality and a modern design.

### Steps
1.  **Create `index.html`:** Set up the basic HTML structure including meta tags, title, links to CSS, and main content areas for the button, food name, and image display, as well as the theme switcher UI. (Completed)
2.  **Create `style.css`:** Define comprehensive styles for the application, including `body`, `.main-content-wrapper`, `.container`, `h1`, `.instruction-text`, `button`, `#food-display`, `#food-name`, `#food-image`, and the theme switcher. Implement light/dark mode using CSS variables. (Completed)
3.  **Create `main.js`:** Implement the JavaScript logic for:
    *   Randomly selecting a food item from a predefined list.
    *   Updating the displayed food name and image source.
    *   Handling the theme switch functionality (saving preference to `localStorage`). (Completed)
4.  **Final Review:** Verify the application's functionality and visual appearance.
