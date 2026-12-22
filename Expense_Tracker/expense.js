const STORAGE_KEY = "expenses_data";

export const loadExpenses = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
};

const saveExpenses = (expenses) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
};

export const validateExpense = (description, amount) => {
    if (!description.trim()) {
        return "Description cannot be empty.";
    }
    if (Number.isNaN(amount) || amount <= 0) {
        return "Amount must be greater than 0.";
    }
    return null;
};

export const addExpense = (expenses, { description, amount, category }) => {
    const newExpense = {
        id: Date.now(),
        description: description.trim(),
        amount,
        category,
    };
    const updated = [...expenses, newExpense];
    saveExpenses(updated);
    return updated;
};

export const deleteExpense = (expenses, id) => {
    const updated = expenses.filter((expense) => expense.id !== id);
    saveExpenses(updated);
    return updated;
};

export const filterByCategory = (expenses, category) => {
    if (category === "All") return expenses;
    return expenses.filter((expense) => expense.category === category);
};

export const calculateTotal = (expenses) => {
    return expenses.reduce((sum, expense) => sum + expense.amount, 0);
};