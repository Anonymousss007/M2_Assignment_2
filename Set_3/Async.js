async function getUser() {
    const resp = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const user = await resp.json();

    console.log(`Name: ${user.name}, City: ${user.address.city}`);
}

getUser();