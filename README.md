# Movie App

A simple React application to search movies by **name**, **genre**, and **rating**.  
The app dynamically filters movies as you type.

---

## **Features**
- Search by movie title (case-insensitive)
- Search by genre (supports multiple genres per movie)
- Search by rating (greater than or equal filter)
- Responsive grid layout for movie cards
- Clean and minimal UI

---

## **Tech Stack**
- **React.js** (Frontend)
- **useReducer Hook** for state management
- **Vanilla CSS** for styling

---

## **Getting Started**

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>


##Folder Structure

src/
 ├── product_DB.js        # Movie data
 ├── reducers/
 │    └── cartReducer.js  # Reducer logic for search
 ├── App.js               # Main component
 ├── App.css              # Styling
 └── index.js             # React entry point

# Future Improvements

Add sorting by rating

Add pagination or infinite scroll

Use a real API instead of static data

Improve styling with Tailwind or Material UI