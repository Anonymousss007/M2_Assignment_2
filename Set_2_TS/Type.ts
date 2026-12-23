interface Student {
    name: string;
    marks: number;
    email?: string;
}

function isStudent(s: unknown): s is Student {
    return typeof s === "object" && s !== null
        && "name" in s && typeof s.name === "string"
        && "marks" in s && typeof s.marks === "number"
        && (!("email" in s) || typeof s.email === "string");
}

const goodJson1 = '{"name": "Aarav", "marks": 88, "email": "aarav@example.com"}';
const goodJson2 = '{"name": "Diya", "marks": 95}';

const badJson1 = '{"name": "Rohan", "marks": "91"}';
const badJson2 = '{"name": "Kabir", "marks": 82, "email": 12345}';
const badJson3 = '{"name": "Ananya"}';

function verifyStudent(s: string): void {
    const data: unknown = JSON.parse(s);

    if (isStudent(data)) {
        console.log("Valid:", data.name, data.marks, data.email ?? "(no email)");
    } else {
        console.log("Invalid:", data);
    }
}

verifyStudent(goodJson1); // Valid: Aarav 88 aarav@example.com
verifyStudent(goodJson2); // Valid: Diya 95 (no email)
verifyStudent(badJson1);  // Invalid: { name: 'Rohan', marks: '91' }
verifyStudent(badJson2);  // Invalid: { name: 'Kabir', marks: 82, email: 12345 }
verifyStudent(badJson3);  // Invalid: { name: 'Ananya' }