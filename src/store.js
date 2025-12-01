export const initialStore = () => {
  return {
    message: null,
    todos: [
      {
        id: 1,
        title: "Make the bed",
        background: null,
      },
      {
        id: 2,
        title: "Do my homework",
        background: null,
      }
    ],
    people: [],
    vehicles: [],
    planets: [],
    favorites: []
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    // case 'add_task':

    //   const { id,  color } = action.payload

    //   return {
    //     ...store,
    //     todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo))
    //   };
    case "set_people":
      return {
        ...store,
        people: action.payload.people
      };

    case "set_vehicles":
      return {
        ...store,
        vehicles: action.payload.vehicles
      };

    case "set_planets":
      return {
        ...store,
        planets: action.payload.planets
      };

    case "add_favorite":
      return {
        ...store,
        favorites: [...store.favorites, action.payload]
      };

    case "remove_favorite":
      return {
        ...store,
        favorites: store.favorites.filter(fav => fav !== action.payload)
      };


    default:
      throw Error('Unknown action.');
  }
}
