import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useBreedList from "./useBreeList";
import Results from "./Results";
import fetchSearch from "./fetchSearch";

const ANIMALS = ["bird", "cat", "dog", "rabbit", "reptile"];


let counter = 0;

const SearchParams = () => {

    counter++;

    // we want to wait until user clicks submit before we set these from the form.
    // that is why we no longer useState breed, or location
    const [requestParams, setRequestParams] = useState({
        location: "", animal: "", breed: ""
    });

    const [animal, setAnimal] = useState("");
    const [breeds, status] = useBreedList(animal);

    const results = useQuery(["petSearch", requestParams], fetchSearch);
    const pets = results?.data?.pets ?? [];

    return (

        <div className="search-params">
            <h2>{counter} SearchParams</h2>
            <form onSubmit={ (e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                const obj = {
                    animal: formData.get("animal") ?? "",
                    breed: formData.get("breed") ?? "",
                    location: formData.get("location") ?? "",
                }
                setRequestParams(obj);
            }}>
                <label htmlFor="location">
                    Location
                    <input 
                      name="location"
                      id="location" placeholder="Location" />
                </label>
                <label htmlFor="animal">
                    Animal
                    <select
                      name="animal"
                      key="animal_select"
                      id="animal_select_id"
                      value={animal}
                      onChange={(e) => {
                        setAnimal(e.target.value);
                      }}
                    >
                        <option key="blankAnimal" value=""></option>
                        {ANIMALS.map((animal) => (
                            <option key={animal.id} id={animal.id} value={animal}>{animal}</option>
                        ))}
                    </select>
                </label>
                <label htmlFor="breed">
                    Breed
                    <select
                      name="breed"
                      key="breed"
                      id="breed"
                      disabled={breeds.length === 0}
                    >
                        <option value=""></option>
                        {breeds.map((breed) => (
                            <option key={breed.id} id={breed.id} value={breed}>{breed}</option>
                        ))}
                    </select>
                </label>
                <button>Submit</button>
            </form>
            <Results pets={pets} />
        </div>
    )
}

export default SearchParams;