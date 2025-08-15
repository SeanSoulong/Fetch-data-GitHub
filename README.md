# Fetch-data-GitHub

This project fetches and displays a list of GitHub users using the GitHub API.

## Features and Functionality

*   Fetches user data from the GitHub API (`https://api.github.com/users`).
*   Displays each user's avatar, username (login), and a link to their GitHub profile.
*   Includes loading and error handling states.
*   Uses React hooks for managing state and side effects.

## Technology Stack

*   **React:** A JavaScript library for building user interfaces.
*   **Vite:** A build tool that provides a fast and optimized development experience.
*   **Axios:** A promise-based HTTP client for making API requests.
*   **CSS:** Used for styling the application.

## Prerequisites

Before you begin, ensure you have the following installed:

*   **Node.js:**  (Recommended version >= 16)
*   **npm** or **yarn:** Package managers for JavaScript. npm is included with Node.js.

## Installation Instructions

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/SeanSoulong/Fetch-data-GitHub.git
    cd Fetch-data-GitHub
    ```

2.  **Navigate to the `my-project` directory:**

    ```bash
    cd my-project
    ```

3.  **Install dependencies:**

    ```bash
    npm install  # or yarn install
    ```

## Usage Guide

1.  **Start the development server:**

    ```bash
    npm run dev  # or yarn dev
    ```

    This will start the Vite development server, usually on `http://localhost:5173/`.  The exact port number will be shown in your terminal.

2.  **Open your browser** and navigate to the address provided by Vite. You should see a list of GitHub users.

## API Documentation

This project uses the public GitHub API to fetch user data.  The endpoint used is:

*   `https://api.github.com/users`

This endpoint returns a JSON array of user objects, each containing properties like `login`, `avatar_url`, and `html_url`.

## Contributing Guidelines

Contributions are welcome!  Here's how you can contribute:

1.  **Fork the repository.**
2.  **Create a new branch for your feature or bug fix:**

    ```bash
    git checkout -b feature/your-feature-name
    ```

3.  **Make your changes and commit them:**

    ```bash
    git add .
    git commit -m "Add your descriptive commit message"
    ```

4.  **Push your changes to your forked repository:**

    ```bash
    git push origin feature/your-feature-name
    ```

5.  **Create a pull request to the `main` branch of the original repository.**

## License Information

License not specified.

## Contact/Support Information

For questions or support, please contact: SeanSoulong (via GitHub or other means).
