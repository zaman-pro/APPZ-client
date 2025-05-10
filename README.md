# ZAPP Store

A React-based App Store platform where users can discover, install, and review apps from multiple categories. Built for seamless user experience with Firebase authentication and a responsive design.

## Live Website

[Visit ZAPP Store](https://b11a9-react-authentication-zaman-pro.netlify.app/)

---

## Project Purpose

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

## Developer Notes

- Firebase config is secured using environment variables.
- All private routes are protected and persist user state.
- Hosted on Netlify with authorized domain in Firebase.
- At least 10 meaningful commits with descriptive messages were made.

---