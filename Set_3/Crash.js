async function getUser() {
    try {
        const resp = await fetch("https://jsonplaceholder.typicode.com/users/999");
        const user = await resp.json();
        console.log(`Name: ${user.name}, City: ${user.address.city}`);
    }
    catch (err) {
        console.log(`user does not exist: ${err}`);
    }
}

getUser();