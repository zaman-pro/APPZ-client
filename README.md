# APPZ Store

A React-based App Store platform where users can discover, install, and review apps from multiple categories. Built for seamless user experience with Firebase authentication and a responsive design.

## Live Website

[Visit APPZ Store](https://b11a9-react-authentication-zaman-pro.netlify.app/)

---

## Project git

To create a user-focused App Store SPA (Single Page Application) that allows:

- Discovering categorized apps
- Installing/uninstalling apps
- Submitting reviews (only after installation)
- Secure user authentication with Firebase
- Smooth routing with protected pages

---

## Key Features

1. Navbar with conditional UI for logged-in vs. guest users
2. Dynamic homepage with:
   - Hero slider for promotions
   - Trending apps section
   - Category-wise app display
   - One additional custom section
3. App details page:
   - Protected route
   - Install/uninstall toggle
   - Submit review (rating + comment)
4. Authentication:
   - Email/password login & register
   - Google OAuth
   - Password validation
   - Forget password (no email verification required)
5. My Profile page:
   - View and update user info via Firebase
6. Dynamic page titles using `react-helmet`
7. 404 Not Found Page
8. One extra route with meaningful content
9. JSON-based app data with imgbb-hosted images
10. Fully responsive across all devices

---

## NPM Packages Used

- **React Router**: Routing and protected routes
- **Firebase**: Authentication and user management
- **React Icons**: Icon set for UI elements
- **Tailwind CSS**: Utility-first CSS framework
- **DaisyUI**: Tailwind component library
- **Swiper**: For homepage slider

---

To install dependencies separately, use:

```sh
npm install <package-name>
```

## Installation and Setup:

1. Clone the repository:
   ```bash
   git clone https://github.com/zaman-pro/APPZ-client.git
   ```
2. Navigate to the project directory:
   ```bash
   cd APPZ-client
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Configure environment variables:
   - Add a `.env.local` file with necessary keys (e.g., firebase config keys).
5. Start the development server:
   ```bash
   npm run dev
   ```

## Contribution Guidelines:

- Fork the repository and create a new branch for your feature.
- Submit a pull request with detailed information about your changes.

---
