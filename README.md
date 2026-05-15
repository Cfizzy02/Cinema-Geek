# Cinema Geek - The Movie Tracker
  This is a small project built to practice React fundamentals, state management, and API integration.

  The application allows you to:
  - View the top 20 most popular movies of the day.
  - Search for over a million movies with real-time updated data.
  - Favorite the best movies of all time.
  - Add future movie night hits to your watchlist.

## Prerequisites 
- Ensure [Node.js](https://nodejs.org/) is installed on your machine.

## Setup Instructions
To get started, clone the repository and install the dependencies:

```bash
git clone git@github.com:Cfizzy02/Cinema-Geek.git
cd Cinema-Geek
npm install
```

## API Configuration
Navigate to [The Movie Database](https://www.themoviedb.org/) website, create an account, and request and API key. Create your own .env file in this format:

```
VITE_API_KEY = "(Your API Key)"
```

## Running the Application
To start using Cinema Geek, run:

```bash
npm run dev
```

## How to Use Cinema Geek 
- Home: View new trending movies.
- Search: Search movies by title by typing the name into the search bar.
- Favorites: Click the heart icon to add the movie to your favorites.
- Watchlist: Click the plus icon to add the movie to your watchlist.
- Navigate: Use the navbar to toggle between the three primary pages.

### Project Outline Credits: [Tech with Tim](https://youtu.be/G6D9cBaLViA?si=3IOlUw0ruY_0LQj8&t=0)