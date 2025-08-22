import { Movies  } from './product_DB';
import { reducerFunction } from './reducers/cartReducer';
import './App.css';
import { useReducer } from 'react';
import { type } from '@testing-library/user-event/dist/type';

function App() {
  const movieList = Movies;

  const inisialState = {
    movieName : "",
    genre : "",
    ratings : ""
  }

 const [{movieName , genre , ratings} , dispatch] = useReducer(reducerFunction , inisialState)
 console.log("Search State:", typeof ratings);

 function movieSearch(e){
     dispatch({
      type: "MOVIE",
      payload : e.target.value
     })
 }

  function generSearch(e){
     dispatch({
      type: "GENER",
      payload : e.target.value
     })
 }

   function ratingSearch(e){
     dispatch({
      type: "RATING",
      payload : e.target.value
     })
 }


const filteredMovies =  movieName.length > 0 ? Movies.filter(list => list.movie_name.toLowerCase().includes(movieName.toLowerCase())) : Movies;
const filterRating = ratings.length > 0    ? filteredMovies.filter(list => list.rating.toString() >=  Number(ratings))   : filteredMovies;
const filterGener = genre.length > 0 ? filterRating.filter(list => list.genre.some(g=> g.toLowerCase().includes(genre.toLowerCase()))) : filterRating;



  
  return (
    <div className="App">
        <header className="header">
          <h1 className="heading-1">Movie App</h1>
          <div className="search-container">
              <input className="input" onChange={movieSearch} type="text" placeholder="Search a Movie | Director | Actor"/>
              <input className="input" onChange={generSearch} type="text" placeholder="Search Gener"/>
              <input className="input" onChange={ratingSearch} type="text" placeholder="Search By Rating"/>
          </div>
          
          </header>

        <div className='movie-list-wrapper'>
            
              {
                filterGener.map(movie => <div key={movie.id} className="card-container">
                  <div className="movie-name">
                    <strong>{movie.movie_name}</strong>
                  </div>
                  <div className="extra-info">
                    <span>{movie.genre.map(e => e)}</span>
                    <div className="star-rating">
                      <span className="material-icons-outlined">star</span>
                      <span>{movie.rating}</span>
                    </div>
                    </div>
                  </div>
                )
              }
             
        </div>

    </div>
  );
}

export default App;
