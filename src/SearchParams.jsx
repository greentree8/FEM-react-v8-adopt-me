import { useState, useEffect, use } from "react";
import Pet from "./Pet";
import useBreedList from "./useBreeList";
import Results from "./Results";

const ANIMALS = ["bird", "cat", "dog", "rabbit", "reptile"];


let counter = 0;

const SearchParams = () => {

    counter++;
    let location2 = "Apple Valley, MN";
    location2 = "";


    // const [location, setLocation] = useState(location2);
    // same thing as above but broken down to show what useState returns
    const locationHook = useState(location2);
    const location = locationHook[0];
    const setLocationUpdaterHookMethod = locationHook[1];
    function setAnimal2(newAnimal) {
        setAnimal(newAnimal);
        console.log("new animal now: ", newAnimal);
    }
    const [animal, setAnimal] = useState("");
    const [breed, setBreed] = useState("");
    const [pets, setPets] = useState([]);
    const [hasMounted, setHasMounted] = useState(false);

    const [breeds, status] = useBreedList(animal);

    useEffect(() => {
        console.log("useEffect has fired");
        if (hasMounted) {
            console.log("useEffect is requesting pets");
            requestPets();
        } else {
            console.log("useEffect is skipping initial requestPets");
            setHasMounted(true);
        }
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    async function requestPets() {
        counter++;
        const res = await fetch(
            `https://pets-v2.dev-apis.com/pets?animal=${animal}&location=${location}&breed=${breed}`
        );
        const json = await res.json();
        setPets(json.pets);
    }

    return (

        <div className="search-params">
            <h2>{counter} SearchParams</h2>
            <form onSubmit={ (e) => {
                e.preventDefault();
                requestPets();
            }}>
                <label htmlFor="location">
                    Location
                    <input 
                      onChange={(e) => setLocationUpdaterHookMethod(e.target.value)}
                      id="location" value={location} placeholder="Location" />
                </label>
                <label htmlFor="animal">
                    Animal
                    <select
                      key="animal_select"
                      id="animal_select_id"
                      value={animal}
                      onChange={(e) => {
                        setAnimal2(e.target.value);
                        setBreed("");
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
                      key="breed"
                      id="breed"
                      disabled={breeds.length === 0}
                      value={breed}
                      onChange={(e) => setBreed(e.target.value)}
                    >
                        <option value=""></option>
                        {breeds.map((breed) => (
                            <option key={breed.id} id={breed.id} value={breed}>{breed}</option>
                        ))}
                    </select>
                </label>
                <button>Submit</button>
            </form>
            {/* {
                pets.map((pet) => (
                    <Pet 
                        name={pet.name}
                        animal={pet.animal}
                        breed={pet.breed} 
                        key={pet.id}
                    />
                ))
            } */}
            <Results pets={pets} />
        </div>
    )
}

export default SearchParams;