import Pet from './Pet'

const Results = (propsOfPets) => {
    console.log("Results.jsx pets: " + JSON.stringify(propsOfPets.pets));
    // console.log("Results.jsx pets length:" + pets.length );
    return (
        <div className='search'>
            {!propsOfPets.pets.length ? (
                <h1>No Pets Found</h1>
            ) : (
                propsOfPets.pets.map((pet) => (
                    <Pet 
                        id={pet.id}
                        animal={pet.animal}
                        breed={pet.breed}
                        name={pet.name}
                        images={pet.images}
                        location={`${pet.city}, ${pet.state}`}
                        key={pet.id}
                    />
                ))
            )}
        </div>
    );
};

// const Results = ( pets ) => {
const Result = ({ pets }) => {
    console.log("Results.jsx pets: " + JSON.stringify(pets));
    console.log("Results.jsx pets length:" + pets.length );
    return (
        <div className='search'>
            {!pets.length ? (
                <h1>No Pets Found</h1>
            ) : (
                pets.map((pet) => (
                    <Pet 
                        id={pet.id}
                        animal={pet.animal}
                        breed={pet.breed}
                        name={pet.name}
                        images={pet.images}
                        location={`${pet.city}, ${pet.state}`}
                        key={pet.id}
                    />
                ))
            )}
        </div>
    );
};

export default Results;
