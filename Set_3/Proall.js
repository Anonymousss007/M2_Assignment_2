async function getMultipleUsers() {
    const ids = [1, 2, 3];

    const requests = ids.map(id =>
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => res.json())
    );

    const users = await Promise.all(requests);

    users.forEach(user => {
        console.log(`${user.id}: ${user.name}`);
    });
}

getMultipleUsers();