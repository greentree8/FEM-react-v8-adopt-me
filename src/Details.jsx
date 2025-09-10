import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Carousel from "./Carousel";
import fetchPet from "./fetchPet";

let counter = 0;
const Details = () => {
    // or desctructure it do just id:
    const {id} = useParams();
    // useQuery: get the "details" of thing id=the passed in id. 
    // if it's not there, run fetchPet
    const PET_DETAILS_QUERY_KEY = "PET_DETAILS_QUERY_KEY";
    const queryKey = [PET_DETAILS_QUERY_KEY, id];
    const methodToCallWhenNotFoundInCache = fetchPet;
    const results = useQuery(queryKey, methodToCallWhenNotFoundInCache);
    if (results.isLoading) {
        return (
            <div className="loading-pane"> 
                <h2 className="loader">loading</h2>
            </div>
        );
    }

    const pet = results.data.pets[0];
    
    return (
        <div className="details">
            <Carousel images={pet.images} />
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