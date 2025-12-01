// Dashboard.jsx
import { useEffect, useRef } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { Link } from "react-router-dom";

export const Dashboard = () => {
	const hasRun = useRef(false);
	const wait = (ms) => new Promise(res => setTimeout(res, ms));
	const { store, dispatch } = useGlobalReducer()
	const API = "https://www.swapi.tech/api";

	const getPeople = async () => {
		try {
			const res = await fetch(`${API}/people`);
			if (!res.ok) {
				console.error("People fetch failed with status:", res.status);
				return;
			}
			const data = await res.json();

			const firstFive = data.results.slice(0, 5);

			const detailedPeople = [];
			for (let p of firstFive) {
				await wait(200);
				const res = await fetch(`${API}/people/${p.uid}`);
				if (!res.ok) {
					console.error(`Failed to fetch person ${p.uid}:`, res.status);
					continue;
				}
				const data = await res.json();
				detailedPeople.push({
					uid: p.uid,
					name: data.result.properties.name,
					birth_year: data.result.properties.birth_year,
					gender: data.result.properties.gender,
					height: data.result.properties.height
				});
			}


			dispatch({
				type: "set_people",
				payload: { people: detailedPeople }
			});

		} catch (err) {
			console.error("People fetch failed:", err);
		}
	};

	const getVehicles = async () => {
		try {
			const res = await fetch(`${API}/vehicles`);
			if (!res.ok) {
				console.error("People fetch failed with status:", res.status);
				return;
			}
			const data = await res.json();

			const firstFive = data.results.slice(0, 5);

			const detailedVehicles = [];
			for (let p of firstFive) {
				await wait(200);
				const res = await fetch(`${API}/vehicles/${p.uid}`);
				if (!res.ok) {
					console.error(`Failed to fetch person ${p.uid}:`, res.status);
					continue;
				}
				const data = await res.json();
				detailedVehicles.push({
					uid: p.uid,
					name: data.result.properties.name,
					length: data.result.properties.length,
					passengers: data.result.properties.passengers,
					cargo_capacity: data.result.properties.cargo_capacity
				});
			}

			dispatch({
				type: "set_vehicles",
				payload: { vehicles: detailedVehicles }
			});

		} catch (err) {
			console.error("Vehicles fetch failed:", err);
		}
	};

	const getPlanets = async () => {
		try {
			const res = await fetch(`${API}/planets`);
			if (!res.ok) {
				console.error("People fetch failed with status:", res.status);
				return;
			}
			const data = await res.json();

			const firstFive = data.results.slice(0, 5);

			const detailedPlanets = [];
			for (let p of firstFive) {
				await wait(200);
				const res = await fetch(`${API}/planets/${p.uid}`);
				if (!res.ok) {
					console.error(`Failed to fetch person ${p.uid}:`, res.status);
					continue;
				}
				const data = await res.json();
				detailedPlanets.push({
					uid: p.uid,
					name: data.result.properties.name,
					diameter: data.result.properties.diameter,
					climate: data.result.properties.climate,
					gravity: data.result.properties.gravity,
					terrain: data.result.properties.terrain,
					population: data.result.properties.population
				});
			}

			dispatch({
				type: "set_planets",
				payload: { planets: detailedPlanets }
			});

		} catch (err) {
			console.error("Planets fetch failed:", err);
		}
	};

	useEffect(() => {
		if (hasRun.current) return;
		hasRun.current = true;
		const fetchAll = async () => {
			await getPeople();
			await wait(500);
			await getVehicles();
			await wait(500);
			await getPlanets();
		};
		fetchAll();
	}, []);

	return (
		<div className="container mt-5">
			<div className="characters">
				<h2 className="mb-4">Star Wars Characters</h2>
				<div className="row">
					{store.people.map((person) => (
						<div className="col-md-4 mb-3" key={person.uid}>
							<div className="card h-100">
								<div className="card-body" style={{backgroundColor:"lemonchiffon"}}>
									<h3 className="card-title">{person.name}</h3>
									<p className="card-text">
										<strong>Birth Year:</strong> {person.birth_year}
									</p>
									<Link
										to={`/people/${person.uid}`}
										className="btn btn-outline-primary mb-2"
										style={{margin:"10px"}}
									>
										Learn More!
									</Link>
									<button
										className="btn btn-outline-warning"
										onClick={() =>
											dispatch({ type: "add_favorite", payload: person.name })
										}
									>
										<i className="fa-regular fa-heart"></i>
									</button>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>

			<div className="vehicles">
				<h2 className="mb-4">Star Wars Vehicles</h2>
				<div className="row">
					{store.vehicles.map((vehicle) => (
						<div className="col-md-4 mb-3" key={vehicle.uid}>
							<div className="card h-100">
								<div className="card-body" style={{backgroundColor:"lemonchiffon"}}>
									<h3 className="card-title">{vehicle.name}</h3>
									<p className="card-text">
										<strong>Length:</strong> {vehicle.length}
									</p>
									<Link
										to={`/vehicles/${vehicle.uid}`}
										className="btn btn-outline-primary mb-2" 
										style={{margin:"10px"}}
									>
										Learn More!
									</Link>
									<button
										className="btn btn-outline-warning"
										onClick={() =>
											dispatch({ type: "add_favorite", payload: vehicle.name })
										}
									>
										<i className="fa-regular fa-heart"></i>
									</button>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>

			<div className="planets">
				<h2 className="mb-4">Star Wars Planets</h2>
				<div className="row">
					{store.planets.map((planet) => (
						<div className="col-md-4 mb-3" key={planet.uid}>
							<div className="card h-100">
								<div className="card-body" style={{backgroundColor:"lemonchiffon"}}>
									<h3 className="card-title">{planet.name}</h3>
									<p className="card-text">
										<strong>Terrain:</strong> {planet.terrain}
									</p>
									<Link
										to={`/planets/${planet.uid}`}
										className="btn btn-outline-primary mb-2"
										style={{margin:"10px"}}
									>
										Learn More!
									</Link>
									<button
										className="btn btn-outline-warning"
										onClick={() =>
											dispatch({ type: "add_favorite", payload: planet.name })
										}
									>
										<i className="fa-regular fa-heart"></i>
									</button>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

// import { useEffect, useRef } from "react";
// import rigoImageUrl from "../assets/img/rigo-baby.jpg";
// import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
// import { Link } from "react-router-dom";

// export const Dashboard = () => {
// 	const hasRun = useRef(false);
// 	const wait = (ms) => new Promise(res => setTimeout(res, ms));
// 	const { store, dispatch } = useGlobalReducer()
// 	const API = "https://www.swapi.tech/api";
// const getPeople = async () => {
// 	try {
// 		const res = await fetch(`${API}/people`);
// 		if (!res.ok) {
// 			console.error("People fetch failed with status:", res.status);
// 			return;
// 		}
// 		const data = await res.json();

// 		const firstFive = data.results.slice(0, 5);

// 		const detailedPeople = [];
// 		for (let p of firstFive) {
// 			await wait(200);
// 			const res = await fetch(`${API}/people/${p.uid}`);
// 			if (!res.ok) {
// 				console.error(`Failed to fetch person ${p.uid}:`, res.status);
// 				continue;
// 			}
// 			const data = await res.json();
// 			detailedPeople.push({
// 				uid: p.uid,
// 				name: data.result.properties.name,
// 				birth_year: data.result.properties.birth_year,
// 				gender: data.result.properties.gender,
// 				height: data.result.properties.height
// 			});
// 		}


// 		dispatch({
// 			type: "set_people",
// 			payload: { people: detailedPeople }
// 		});

// 	} catch (err) {
// 		console.error("People fetch failed:", err);
// 	}
// };

// const getVehicles = async () => {
// 	try {
// 		const res = await fetch(`${API}/vehicles`);
// 		if (!res.ok) {
// 			console.error("People fetch failed with status:", res.status);
// 			return;
// 		}
// 		const data = await res.json();

// 		const firstFive = data.results.slice(0, 5);

// 		const detailedVehicles = [];
// 		for (let p of firstFive) {
// 			await wait(200);
// 			const res = await fetch(`${API}/vehicles/${p.uid}`);
// 			if (!res.ok) {
// 				console.error(`Failed to fetch person ${p.uid}:`, res.status);
// 				continue;
// 			}
// 			const data = await res.json();
// 			detailedVehicles.push({
// 				uid: p.uid,
// 				name: data.result.properties.name,
// 				length: data.result.properties.length,
// 				passengers: data.result.properties.passengers,
// 				cargo_capacity: data.result.properties.cargo_capacity
// 			});
// 		}

// 		dispatch({
// 			type: "set_vehicles",
// 			payload: { vehicles: detailedVehicles }
// 		});

// 	} catch (err) {
// 		console.error("Vehicles fetch failed:", err);
// 	}
// };

// const getPlanets = async () => {
// 	try {
// 		const res = await fetch(`${API}/planets`);
// 		if (!res.ok) {
// 			console.error("People fetch failed with status:", res.status);
// 			return;
// 		}
// 		const data = await res.json();

// 		const firstFive = data.results.slice(0, 5);

// 		const detailedPlanets = [];
// 		for (let p of firstFive) {
// 			await wait(200);
// 			const res = await fetch(`${API}/planets/${p.uid}`);
// 			if (!res.ok) {
// 				console.error(`Failed to fetch person ${p.uid}:`, res.status);
// 				continue;
// 			}
// 			const data = await res.json();
// 			detailedPlanets.push({
// 				uid: p.uid,
// 				name: data.result.properties.name,
// 				diameter: data.result.properties.diameter,
// 				climate: data.result.properties.climate,
// 				gravity: data.result.properties.gravity,
// 				terrain: data.result.properties.terrain,
// 				population: data.result.properties.population
// 			});
// 		}

// 		dispatch({
// 			type: "set_planets",
// 			payload: { planets: detailedPlanets }
// 		});

// 	} catch (err) {
// 		console.error("Planets fetch failed:", err);
// 	}
// };

// 	useEffect(() => {
// 		if (hasRun.current) return;
// 		hasRun.current = true;
// 		const fetchAll = async () => {
// 			await getPeople();
// 			await wait(500);

// 			await getVehicles();
// 			await wait(500);

// 			await getPlanets();
// 		};
// 		fetchAll();
// 	}, []);



// 	return (
// 		<div className="container mt-5">
// 			<div className="characters">
// 				<h2 className="mb-4">Star Wars Characters</h2>
// 				<div className="row">
// 					{store.people.map((person) => (
// 						<div className="col-md-4 mb-3" key={person.uid}>
// 							<div className="card h-100">
// 								<img
// 									src="..."
// 									className="card-img-top"
// 									alt={person.name}
// 								/>
// 								<div className="card-body">
// 									<h3 className="card-title">{person.name}</h3>
// 									<p className="card-text">
// 										<strong>Birth Year:</strong> {person.birth_year} <br />
// 										<strong>Gender:</strong> {person.gender} <br />
// 										<strong>Height:</strong> {person.height} cm <br />
// 									</p>
// 									<button type="button" className="btn btn-outline-primary">Learn More!</button>
// 									<button
// 										className="btn btn-outline-warning"
// 										onClick={() =>
// 											dispatch({ type: "add_favorite", payload: person.name })
// 										}
// 									>
// 										<i className="fa-regular fa-heart"></i>
// 									</button>
// 								</div>
// 							</div>
// 						</div>
// 					))}
// 				</div>

// 			</div>
// 			<div className="vehicles">
// 				<h2 className="mb-4">Star Wars Vehicles</h2>
// 				<div className="row">
// 					{store.vehicles.map((vehicle) => (
// 						<div className="col-md-4 mb-3" key={vehicle.uid}>
// 							<div className="card h-100">
// 								<img
// 									src="..."
// 									className="card-img-top"
// 									alt={vehicle.name}
// 								/>
// 								<div className="card-body">
// 									<h3 className="card-title">{vehicle.name}</h3>
// 									<p className="card-text">
// 										<strong>Length:</strong> {vehicle.length} m <br />
// 										<strong>Passengers:</strong> {vehicle.passengers} people <br />
// 										<strong>Cargo Capacity:</strong> {vehicle.cargo_capacity} <br />
// 									</p>
// 									<button type="button" className="btn btn-outline-primary">Learn More!</button>
// 									<button
// 										className="btn btn-outline-warning"
// 										onClick={() =>
// 											dispatch({ type: "add_favorite", payload: vehicle.name })
// 										}
// 									>
// 										<i className="fa-regular fa-heart"></i>
// 									</button>
// 								</div>
// 							</div>
// 						</div>
// 					))}
// 				</div>
// 			</div>
// 			<div className="planets">
// 				<h2 className="mb-4">Star Wars Planets</h2>
// 				<div className="row">
// 					{store.planets.map((planet) => (
// 						<div className="col-md-4 mb-3" key={planet.uid}>
// 							<div className="card h-100">
// 								<img
// 									src="..."
// 									className="card-img-top"
// 									alt={planet.name}
// 								/>
// 								<div className="card-body">
// 									<h3 className="card-title">{planet.name}</h3>
// 									<p className="card-text">
// 										<strong>Diameter:</strong> {planet.diameter} <br />
// 										<strong>Climate:</strong> {planet.climate} <br />
// 										<strong>Gravity:</strong> {planet.gravity} <br />
// 										<strong>Terrain:</strong> {planet.terrain} <br />
// 										<strong>Population:</strong> {planet.population} <br />
// 									</p>
// 									<button type="button" className="btn btn-outline-primary">Learn More!</button>
// 									<button
// 										className="btn btn-outline-warning"
// 										onClick={() =>
// 											dispatch({ type: "add_favorite", payload: planet.name })
// 										}
// 									>
// 										<i className="fa-regular fa-heart"></i>
// 									</button>
// 								</div>
// 							</div>
// 						</div>
// 					))}
// 				</div>
// 			</div>
// 		</div>
// 	);
// }; 