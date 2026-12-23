function isBook(v) {
    if (typeof v !== "object" || v === null)
        return false;
    if (!("id" in v) || typeof v.id !== "number")
        return false;
    if (!("title" in v) || typeof v.title !== "string")
        return false;
    if ("year" in v && v.year !== undefined && typeof v.year !== "number")
        return false;
    if (!("status" in v))
        return false;
    if (v.status === "available") {
        return !("memberId" in v);
    }
    if (v.status === "issued") {
        return "memberId" in v && typeof v.memberId === "number";
    }
    return false;
}
function loadBooksFromJson(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!Array.isArray(parsed)) {
        return { valid: [], rejected: [parsed] };
    }
    const valid = [];
    const rejected = [];
    for (const item of parsed) {
        if (isBook(item)) {
            valid.push(item);
        }
        else {
            rejected.push(item);
        }
    }
    return { valid, rejected };
}
export function addBook(books, input) {
    if (books.some((b) => b.id === input.id)) {
        return { ok: false, error: `Book ID ${input.id} already exists.` };
    }
    const newBook = { ...input, status: "available" };
    return { ok: true, value: [...books, newBook] };
}
export function issueBook(books, members, bookId, memberId) {
    const book = books.find((b) => b.id === bookId);
    if (!book) {
        return { ok: false, error: `Unknown book ID: ${bookId}.` };
    }
    const member = members.find((m) => m.id === memberId);
    if (!member) {
        return { ok: false, error: `Unknown member ID: ${memberId}.` };
    }
    if (book.status === "issued") {
        return {
            ok: false,
            error: `Book "${book.title}" (ID ${bookId}) is already issued to member ${book.memberId}.`,
        };
    }
    const updated = books.map((b) => b.id === bookId
        ? { id: b.id, title: b.title, ...(b.year !== undefined ? { year: b.year } : {}), status: "issued", memberId }
        : b);
    return { ok: true, value: updated };
}
export function returnBook(books, bookId) {
    const book = books.find((b) => b.id === bookId);
    if (!book) {
        return { ok: false, error: `Unknown book ID: ${bookId}.` };
    }
    if (book.status === "available") {
        return { ok: false, error: `Book "${book.title}" (ID ${bookId}) is already available.` };
    }
    const updated = books.map((b) => b.id === bookId
        ? { id: b.id, title: b.title, ...(b.year !== undefined ? { year: b.year } : {}), status: "available" }
        : b);
    return { ok: true, value: updated };
}
export function searchByTitle(books, query) {
    const q = query.trim().toLowerCase();
    return books.filter((b) => b.title.toLowerCase().includes(q));
}
const members = [
    { id: 1, name: "Aarav" },
    { id: 2, name: "Meera" },
];
const jsonInput = JSON.stringify([
    { id: 1, title: "Clean Code", year: 2008, status: "available" },
    { id: 2, title: "The Pragmatic Programmer", year: 1999, status: "issued", memberId: 1 },
    { id: "bad", title: "Invalid ID", status: "available" }, // Bad record #1
    { id: 3, title: "Issued Without Member", status: "issued" }, // Bad record #2
]);
console.log("--- Load from JSON ---");
const loaded = loadBooksFromJson(jsonInput);
let books = loaded.valid;
console.log("Valid books:", books);
console.log("Rejected records:", loaded.rejected);
console.log("\n--- addBook ---");
const addRes = addBook(books, { id: 4, title: "Designing Data-Intensive Applications", year: 2017 });
if (addRes.ok) {
    books = addRes.value;
    console.log("Added book ID 4. Total books:", books.length);
}
else {
    console.log("Error:", addRes.error);
}
console.log("\n--- issueBook (valid) ---");
const issueOk = issueBook(books, members, 1, 2);
if (issueOk.ok) {
    books = issueOk.value;
    console.log("Issued book ID 1 to member 2.");
}
else {
    console.log("Error:", issueOk.error);
}
console.log("\n--- issueBook (already issued error) ---");
const issueAlready = issueBook(books, members, 2, 2);
if (!issueAlready.ok)
    console.log("Error:", issueAlready.error);
console.log("\n--- issueBook (unknown book ID error) ---");
const issueUnknownBook = issueBook(books, members, 99, 1);
if (!issueUnknownBook.ok)
    console.log("Error:", issueUnknownBook.error);
console.log("\n--- issueBook (unknown member ID error) ---");
const issueUnknownMember = issueBook(books, members, 4, 99);
if (!issueUnknownMember.ok)
    console.log("Error:", issueUnknownMember.error);
console.log("\n--- returnBook (valid) ---");
const returnOk = returnBook(books, 2);
if (returnOk.ok) {
    books = returnOk.value;
    console.log("Returned book ID 2.");
}
else {
    console.log("Error:", returnOk.error);
}
console.log("\n--- returnBook (unknown ID error) ---");
const returnUnknown = returnBook(books, 99);
if (!returnUnknown.ok)
    console.log("Error:", returnUnknown.error);
console.log("\n--- searchByTitle ---");
console.log("Search 'clean':", searchByTitle(books, "clean"));
