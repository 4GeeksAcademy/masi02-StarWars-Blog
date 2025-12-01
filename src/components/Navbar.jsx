import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { Link } from "react-router-dom";

export const Navbar = () => {
    const { store } = useGlobalReducer();

    return (
        <nav className="navbar navbar-light bg-light">
            <div className="container">
				<Link to="/">
					<img
						src="https://cdn.freebiesupply.com/logos/large/2x/star-wars-logo-png-transparent.png"
						alt="star wars logo"
						style={{ height: "80px" }}
					/>
				</Link>
                
                <div className="ml-auto">
                    <div className="dropdown">
                        <button
                            className="btn btn-primary dropdown-toggle"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            Favorites ({store.favorites.length})
                        </button>
                        <ul className="dropdown-menu">
                            {store.favorites.length === 0 ? (
                                <li>
                                    <span className="dropdown-item text-muted">
                                        No favorites yet
                                    </span>
                                </li>
                            ) : (
                                store.favorites.map((item, index) => (
                                    <li key={index}>
                                        <span className="dropdown-item">{item}</span>
                                    </li>
                                ))
                            )}
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    );
};
