import {useState, useEffect} from "react";

const localCache = {};

export default function useBreedList(animal) {
    const [breedList, setBreedList] = useState([]);
    const [status, setStatus] = useState("unloaded");
    let flaggy = "david";
    useEffect(() => {
        console.log(flaggy);
        if (!animal) {
            setBreedList([]);
        } else if (localCache[animal]) {
            setBreedList(localCache[animal]);
        } else {
            const breedPromise = requestBreedList();
            breedPromise.then((aBreed) => {

                // flaggy = "setting flaggy in then";
                // console.log("aBreed" + JSON.stringify(aBreed));
                console.log("then flaggy:" + flaggy);

            }).finally((anAnimal) => {
                flaggy = "setting flaggy in finally";
                // console.log("anAnimal" + JSON.stringify(anAnimal));
                // console.log("animal" + JSON.stringify(animal));
                console.log("finally flaggy:" + flaggy);

            });
            

        }

        async function requestBreedList() {
            setBreedList([]);
            setStatus("Loading");

            const res = await fetch(
                `https://pets-v2.dev-apis.com/breeds?animal=${animal}`
            );
            const json = await res.json();
            localCache[animal] = json.breeds || [];
            setBreedList(localCache[animal]);
            setStatus("Loadded");
            return localCache[animal];
        }
    }, [animal]); // call this useeffect when animal changes

    return [breedList, status];
}