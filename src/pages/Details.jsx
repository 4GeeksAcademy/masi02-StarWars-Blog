import { useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

const DetailSection = ({ title, children }) => (
    <div style={{
        flex: 1,
        padding: "0 12px",
        borderRight: "1px solid #444",
        minWidth: 120,
        color: "#ddd"
    }}>
        <h6 className="fs-2" style={{ fontWeight: "bold", borderBottom: "1px solid", color: "lightsteelblue", paddingBottom: 6}}>
            {title.toUpperCase()}
        </h6>
        <div style={{ marginTop: 8, fontSize: 14 }}>
            {children}
        </div>
    </div>
);

export const Details = ({ type }) => {
    const { uid } = useParams();
    const { store } = useGlobalReducer();

    let item;
    if (type === "people") item = store.people.find(p => p.uid === uid);
    if (type === "vehicles") item = store.vehicles.find(v => v.uid === uid);
    if (type === "planets") item = store.planets.find(p => p.uid === uid);

    if (!item) return <p>Item not found</p>;

    return (
        <div className="container mt-5 text-center solid" style={{ color: "#e2e61cff"}}>
            <h2>{item.name}</h2>

            <div style={{ display: "flex", gap: 20, marginTop: 20, background: "#222222bd", padding: 30, borderRadius: 8 }}>
                {type === "people" && (
                    <>
                        <DetailSection   title="Basic Info">
                            <div className="row align-items-start" style={{marginTop:30}}>
                                <div className="col fs-5" style={{color: "lightsteelblue", fontFamily: "inherit"}}><strong>Birth Year:</strong> <br /> {item.birth_year}</div>
                                <div className="col fs-5" style={{color: "lightsteelblue", fontFamily: "inherit"}}><strong>Gender:</strong> <br /> {item.gender}</div>
                                <div className="col fs-5" style={{color: "lightsteelblue", fontFamily: "inherit"}}><strong>Height:</strong> <br /> {item.height} cm</div>
                            </div>

                        </DetailSection>
                    </>
                )}

                {type === "vehicles" && (
                    <>
                        <DetailSection title="Basic Info">
                             <div className="row align-items-start" style={{marginTop:30}}>
                                <div className="col fs-5" style={{color: "lightsteelblue", fontFamily: "inherit"}}><strong>Length:</strong> <br /> {item.length} m</div>
                                <div className="col fs-5" style={{color: "lightsteelblue", fontFamily: "inherit"}}><strong>Passengers:</strong> <br /> {item.passengers}</div>
                            </div>

                        </DetailSection>
                    </>
                )}

                {type === "planets" && (
                    <>
                        <DetailSection title="Basic Info">
                            <div className="row align-items-start" style={{marginTop:30}}>
                                <div className="col fs-5" style={{color: "lightsteelblue", fontFamily: "inherit"}}><strong>Terrain:</strong> <br />{item.terrain}</div>
                                <div className="col fs-5" style={{color: "lightsteelblue", fontFamily: "inherit"}}><strong>Diameter:</strong><br /> {item.diameter}</div>
                                <div className="col fs-5" style={{color: "lightsteelblue", fontFamily: "inherit"}}><strong>Climate:</strong><br /> {item.climate}</div>
                                <div className="col fs-5" style={{color: "lightsteelblue", fontFamily: "inherit"}}><strong>Gravity:</strong> <br />{item.gravity}</div>
                                <div className="col fs-5" style={{color: "lightsteelblue", fontFamily: "inherit"}}><strong>Population:</strong> <br />{item.population}</div>
                            </div>

                        </DetailSection>
                    </>
                )}
            </div>
        </div>
    );
};
