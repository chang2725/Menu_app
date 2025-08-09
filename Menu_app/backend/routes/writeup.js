const express = require("express");
const mongoose = require('mongoose');
const IncomeExpense = require("../model/expense")
require('dotenv').config();

const admin = express.Router();

// MongoDB connection string
const connectionString = "mongodb+srv://changvijay:1101@cluster0.hbcoc0s.mongodb.net/menu?retryWrites=true&w=majority&appName=Cluster0";
mongoose.connect(connectionString, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('Connected to MongoDB!'))
  .catch((error) => console.error('Error connecting to MongoDB:', error));

// GET total income and expanse 
  admin.get('/admin', async (req, res) => {
    try {
      const result = await IncomeExpense.aggregate([
        {
          $group: {
            _id: "$category",        // Group by 'category' (either 'Income' or 'Expanse')
            totalAmount: { $sum: "$amount" }  // Sum up 'amount' for each group
          }
        }
      ]);
      // Transform the result into a more readable format
      const totals = {
        income: 0,
        expanse: 0,
      };
  
      result.forEach((item) => {
        if (item._id === 'Income') {
          totals.income = item.totalAmount;
        } else if (item._id === 'Expense') {
          totals.expanse = item.totalAmount;
        }
      });
  
      // Return the result as a JSON response
      res.json(totals);
    } catch (error) {
      console.error('Error aggregating data:', error);
      res.status(500).json({ message: 'Server error' });
    }
  });
// get monthlyincome
admin.get('/incomeByMonth', async (req, res) => {
  try {
    const incomeByMonth = await IncomeExpense.aggregate([
      {
        $group: {
          _id: { $month: "$date" }, // Group by month from the date field
          totalIncome: { $sum: "$income" } // Sum income for each month
        }
      },
      { $sort: { "_id": 1 } } // Sort by month (ascending)
    ]);
    res.json(incomeByMonth);
  } catch (error) {
    res.status(500).send('Error fetching data');
  }
});

// POST route for /incomeExpanse
admin.post('/incomeExpanse', async  (req, res) => {
  const { description, category, date, amount } = req.body;
  console.log("Received form data:", { category, description, date, amount });
  const newRecord = new IncomeExpense({
    category,
    description,
    date,
    amount,
  });

  try {
    // Save the record to the database
    await newRecord.save();
    res.json({ message: "Form data saved successfully!" });
  } catch (error) {
    console.error("Error saving data:", error);
    res.status(500).json({ message: "Error saving data." });
  }
});

// Export the admin router
module.exports = admin;
