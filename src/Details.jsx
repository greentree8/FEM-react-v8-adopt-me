import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import fetchPet from "./fetchPet";
let counter = 0;
const Details = () => {
    const parms = useParams();
    // or desctructure it do just id:
    const {id} = useParams();
    console.log(JSON.stringify(parms));
    // useQuery: get the "details" of thing id=the passed in id. 
    // if it's not there, run fetchPet
    const PET_DETAILS_QUERY_KEY = "PET_DETAILS_QUERY_KEY";
    const queryKey = [PET_DETAILS_QUERY_KEY, id];
    const methodToCallWhenNotFoundInCache = fetchPet;
    console.log("Details.jsx before fetchPet");
    const results = useQuery(queryKey, methodToCallWhenNotFoundInCache);
    console.log("Details.jsx after fetchPet");
    if (results.isLoading) {
        console.log("Details.jsx still loading" + counter++);
        
        return (
            <div className="loading-pane"> 
                <h2 className="loader">loading</h2>
            </div>
        );
    }

    const pet = results.data.pets[0];
    console.log(JSON.stringify(results));

    return (
        <div className="details">
            <div>
                <h1>{pet.name}</h1>
                <h2>{pet.animal} | {pet.breed} | {pet.state} </h2>
                <button>Adopt {pet.name} </button>
                <p>{pet.description}</p>
            </div>      
        </div>
    );
}

export default Details;