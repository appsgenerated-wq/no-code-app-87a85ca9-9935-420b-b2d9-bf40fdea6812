# FlavorFleet - Restaurant Management App

This is a full-stack React application built with Manifest as the backend. FlavorFleet allows restaurant owners to manage their restaurants and menus effortlessly.

## Features

- **User Authentication**: Secure signup and login for restaurant owners.
- **Restaurant Management**: Create, read, and delete your restaurants.
- **Menu Management**: For each restaurant, create and view menu items with descriptions and prices.
- **Ownership Policies**: Data is secured so that only the owner of a restaurant can manage it.
- **Auto-Generated Admin Panel**: A complete admin interface is available at `/admin` for easy data management.

## Tech Stack

- **Backend**: Manifest (YAML-based backend-as-a-service)
- **Frontend**: React, Vite, Tailwind CSS
- **SDK**: `@mnfst/sdk` for all backend communication

## Getting Started

1.  **Install Dependencies**

    ```bash
    npm install
    ```

2.  **Run the Development Server**

    ```bash
    npm run dev
    ```

    The application will be available at `http://localhost:5173`.

3.  **Accessing the App**

    - **Demo User**: Login with `owner@example.com` / `password` to see a pre-populated dashboard.
    - **Admin Panel**: Access the backend admin panel at `${BACKEND_URL}/admin` with credentials `admin@manifest.build` / `admin`.