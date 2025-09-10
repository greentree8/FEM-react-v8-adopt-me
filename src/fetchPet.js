const fetchPet = async ({queryKey}) => {
    const id = queryKey[1];
    console.log("Starting async call");
    console.time("Starging async call from fetchPets.js");
    const apiRes = await fetch(`http://pets-v2.dev-apis.com/pets?id=${id}`);
    console.timeEnd("Starging async call from fetchPets.js");
    console.log("End async call");
    // 2 second wait:
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    await new Promise((resolve) => {
        setTimeout(() => {
            console.log("2 seconds have passed!");
            resolve();
        }, 2000);
    });

    if (!apiRes.ok) {
        throw new Error(`details/${id} fetch not ok`);
    }

    // react query expects you to return a promise.  
    // recall async functions always return a promise
    return apiRes.json();// json() returns a promise.
}

export default fetchPet;
