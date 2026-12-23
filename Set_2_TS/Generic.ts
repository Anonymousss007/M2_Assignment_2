function groupBy<T, K extends PropertyKey>( items: T[], keyFn: (item: T) => K): Record<K, T[]> {
    return items.reduce((groups, item) => {
        const key = keyFn(item);
        if (!groups[key]) {
            groups[key] = [];
        }
        groups[key].push(item);
        return groups;
    }, {} as Record<K, T[]>);
}

const users = [
    { name: "Aarav", role: "admin" },
    { name: "Diya", role: "user" },
    { name: "Rohan", role: "admin" },
];

const groupedByRole = groupBy(users, (user) => user.role);
console.log(groupedByRole);