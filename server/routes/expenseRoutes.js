const express = require("express");
const router = express.Router();

const {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
  getSummary,
  getCategoryAnalytics,
   getMonthlyExpenses,
   getRecentTransactions,
   searchExpenses,
} = require("../controllers/expenseController");

const { protect } = require("../middleware/authMiddleware");

// Add Expense
router.post("/", protect, addExpense);

// Get All Expenses
router.get("/", protect, getExpenses);

// Dashboard Summary
router.get("/summary", protect, getSummary);

// Category Analytics
router.get("/categories", protect, getCategoryAnalytics);

// Monthly Analytics
router.get("/monthly", protect, getMonthlyExpenses);
// Recent Transactions
router.get("/recent", protect, getRecentTransactions);
router.get("/search", protect, searchExpenses);

// Update Expense
router.put("/:id", protect, updateExpense);

// Delete Expense
router.delete("/:id", protect, deleteExpense);

module.exports = router;