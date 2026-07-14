const mongoose = require("mongoose");
const Expense = require("../models/Expense");
// Add Expense
const addExpense = async (req, res) => {
  try {
    const { title, amount, type, category, note, date } = req.body;

    if (!title || !amount || !type || !category) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    const expense = await Expense.create({
      user: req.user._id,
      title,
      amount,
      type,
      category,
      note,
      date,
    });

    res.status(201).json({
      success: true,
      message: "Expense added successfully",
      expense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Get All Expenses

const getExpenses = async (req, res) => {
  try {
    const { filter } = req.query;

    let query = {
      user: req.user._id,
    };

    const today = new Date();

    if (filter === "today") {
      query.date = {
        $gte: new Date(today.setHours(0, 0, 0, 0)),
      };
    }

    if (filter === "7days") {
      const last7Days = new Date();
      last7Days.setDate(last7Days.getDate() - 7);

      query.date = {
        $gte: last7Days,
      };
    }

    if (filter === "30days") {
      const last30Days = new Date();
      last30Days.setDate(last30Days.getDate() - 30);

      query.date = {
        $gte: last30Days,
      };
    }

    if (filter === "month") {
      query.date = {
        $gte: new Date(today.getFullYear(), today.getMonth(), 1),
      };
    }

    const expenses = await Expense.find(query).sort({
      date: -1,
    });

    res.status(200).json({
      success: true,
      count: expenses.length,
      expenses,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
}; 

// Update Expense
const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    if (expense.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        success: false,
        message: "Not authorized",
      });
    }

    const updatedExpense = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Expense updated successfully",
      expense: updatedExpense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Delete Expense
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    if (expense.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        success: false,
        message: "Not authorized",
      });
    }

    await Expense.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Expense deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Dashboard Summary
const getSummary = async (req, res) => {
  try {
    const expenses = await Expense.find({
      user: req.user._id,
    });

    let totalIncome = 0;
    let totalExpense = 0;

    expenses.forEach((item) => {
      if (item.type === "Income") {
        totalIncome += item.amount;
      } else {
        totalExpense += item.amount;
      }
    });

    const balance = totalIncome - totalExpense;

    res.status(200).json({
      success: true,
      summary: {
        totalIncome,
        totalExpense,
        balance,
        totalTransactions: expenses.length,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Category Analytics
const getCategoryAnalytics = async (req, res) => {
  try {
    const categories = await Expense.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(req.user._id),
          type: "Expense",
        },
      },
      {
        $group: {
          _id: "$category",
          totalAmount: {
            $sum: "$amount",
          },
        },
      },
      {
        $sort: {
          totalAmount: -1,
        },
      },
    ]);

    res.status(200).json({
      success: true,
      categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Monthly Expense Analytics
const getMonthlyExpenses = async (req, res) => {
  try {
    const monthlyExpenses = await Expense.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(req.user._id),
          type: "Expense",
        },
      },
      {
        $group: {
          _id: { $month: "$date" },
          totalAmount: {
            $sum: "$amount",
          },
        },
      },
      {
        $sort: {
          _id: 1,
        },
      },
    ]);

    res.status(200).json({
      success: true,
      monthlyExpenses,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Recent Transactions
const getRecentTransactions = async (req, res) => {
  try {
    const transactions = await Expense.find({
      user: req.user._id,
    })
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      count: transactions.length,
      transactions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Search Expenses
const searchExpenses = async (req, res) => {
  try {
    const keyword = req.query.keyword || "";

    const expenses = await Expense.find({
      user: req.user._id,
      title: {
        $regex: keyword,
        $options: "i",
      },
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: expenses.length,
      expenses,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
  getSummary,
  getCategoryAnalytics,
  getMonthlyExpenses,
  getRecentTransactions,
  searchExpenses,
};