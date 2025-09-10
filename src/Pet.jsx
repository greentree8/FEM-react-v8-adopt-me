import { Link } from "react-router-dom";
// import React from 'react';

// const Pet = (pets) => {
//   return React.createElement('div', {}, [
//     React.createElement('h1', {}, pets.name),
//     React.createElement('h2', {}, pets.animal),
//     React.createElement('h2', {}, pets.breed),
//   ]);
// };

// exactly the same as above but using JSX:
// const Pet = ({pets}) => {
const Pet2 = (pets) => {
    console.log("Pet.jsx pets:" + JSON.stringify(pets));
    return (
        <div>jsx version of Pet
            <h1>{pets.name}</h1>
            <h2>{pets.animal}</h2>
            <h2>{pets.breed}</h2>
        </div>
    )
}

// or destructureing (extract the property values)
const Pet = ({name, animal, breed, images, location, id}) => {
    console.log("Pet.jsx name:" + JSON.stringify(name));
    let hero = "http://pets-images.dev-apis.com/pets/none.jpg";
    if (images.length) {
        hero = images[0];
    }

    return (
        <Link to={`/details/${id}`} className="pet">
            <div className="image-container">
                <img src={hero} alt={name} />
            </div>
            <div className="info">
                <h1>{name}</h1>
                <h2>
                    {animal} - {breed} - {location}
                </h2>
            </div>

        </Link>
        // <div>jsx version of Pet
        //     <h1>{name}</h1>
        //     <h2>{animal}</h2>
        //     <h2>{breed}</h2>
        // </div>
    )
}


export default Pet;