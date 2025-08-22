    export function reducerFunction(state , action){
    switch (action.type) {
      case "MOVIE": 
        return {
          ...state , 
          movieName: action.payload,
        }
      case "GENER": 
        return {
          ...state , 
          genre: action.payload,
        }
      case "RATING": 
        return {
          ...state , 
          ratings: action.payload,
        }
  
      default: 
      return state;
  
    }
  }