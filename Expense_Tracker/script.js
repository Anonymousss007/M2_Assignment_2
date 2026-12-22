import {
    loadExpenses,
    validateExpense,
    addExpense,
    deleteExpense,
    filterByCategory,
    calculateTotal,
} from "./expense.js";

const form = document.querySelector("#expense-form");
const descriptionInput = document.querySelector("#description");
const amountInput = document.querySelector("#amount");
const categoryInput = document.querySelector("#category");
const filterSelect = document.querySelector("#filter-category");
const listEl = document.querySelector("#expense-list");
const totalEl = document.querySelector("#total-amount");
const errorEl = document.querySelector("#error");

let expenses = loadExpenses();

const render = () => {
    const selectedCategory = filterSelect.value;
    const visibleExpenses = filterByCategory(expenses, selectedCategory);

    listEl.innerHTML = "";

    visibleExpenses.forEach((expense) => {
        const { id, description, amount, category } = expense;

        const li = document.createElement("li");
        li.className = "expense-item";

        const infoDiv = document.createElement("div");
        const title = document.createElement("div");
        title.textContent = description;

        const meta = document.createElement("div");
        meta.className = "expense-meta";
        meta.textContent = category;

        infoDiv.appendChild(title);
        infoDiv.appendChild(meta);

        const rightDiv = document.createElement("div");
        rightDiv.className = "expense-right";

        const price = document.createElement("span");
        price.textContent = `Rs.${amount.toFixed(2)}`;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => {
            expenses = deleteExpense(expenses, id);
            render();
        });

        rightDiv.appendChild(price);
        rightDiv.appendChild(deleteBtn);

        li.appendChild(infoDiv);
        li.appendChild(rightDiv);
        listEl.appendChild(li);
    });

    const total = calculateTotal(visibleExpenses);
    totalEl.textContent = total.toFixed(2);
};

form.addEventListener("submit", (event) => {
    event.preventDefault(); // Prevent page reload

    const description = descriptionInput.value;
    const amount = Number(amountInput.value);
    const category = categoryInput.value;

    const errorMessage = validateExpense(description, amount);
    if (errorMessage) {
        errorEl.textContent = errorMessage;
        return;
    }

    errorEl.textContent = "";
    expenses = addExpense(expenses, { description, amount, category });

    form.reset();
    render();
});

filterSelect.addEventListener("change", () => {
    render();
});

render();