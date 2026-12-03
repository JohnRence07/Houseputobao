# House of Puto Bao - Frontend Rehaul

A modern, mobile-responsive Single Page Application (SPA) rehaul of the House of Puto Bao website. Built with React, React Router, and styled using Bootstrap + Bootswatch (Journal theme) without any external component libraries.

## 📋 Prerequisites
Before running this project, make sure you have the following installed on your machine:
*   **Node.js** (v18 or higher recommended) - [Download here](https://nodejs.org/)
*   **npm** (comes bundled with Node.js)
*   **Git** - [Download here](https://git-scm.com/)

## 🚀 How to Run Locally

Follow these steps to get the project running on your local machine:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/JohnRence07/Houseputobao.git

2. Navigate into the project folder:

cd Houseputobao

3. Switch to the development branch:

git checkout houseputobao-frontend

4. Download all required dependencies:

npm install
(This command will download all React, React Router, Bootstrap, Bootswatch, FontAwesome, and Vite needed).

5. Start the development server:

npm run dev

6. Open in your browser:
Click the http://localhost:5173 link that appears in your terminal.

🛠️ Tech Stack Used
React (via Vite): Fast build tool and modern React setup.
React Router DOM: For SPA navigation (zero page reloads).
Bootstrap 5 & Bootswatch (Journal): For responsive layout and styling.
FontAwesome: For social media icons in the footer.
Custom CSS: For brand-specific colors and utility classes.

📱 Features
Fully Mobile-Responsive: Navbar collapses into a hamburger menu on small screens, and product grids stack automatically.

Dynamic Filtering: The Menu page uses React useState to filter products by category (Puto Bao, Kakanin, Bilao, etc.) without reloading the page.

Reusability: The code follows DRY (Don't Repeat Yourself) principles with dedicated reusable components (Cardproduct, StoreCard, Navbar, Footer).

Informative Landing Page: Includes a Hero section with call-to-action buttons, a featured products section, and a comprehensive footer.

Store Locations: A clean page displaying all branch locations with map placeholders and contact details.

Dummy Data: Product and store information is separated into a dedicated data file (hopbData.js) for easy management.

