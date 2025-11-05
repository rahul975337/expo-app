import { AddExpense, Header, TransactionsList } from "@/components";
import { Transaction } from "@/types";
import { useState } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const dummyTransactions: Transaction[] = [
  {
    id: "tx1",
    time: "12-06-25 ",
    category: "Food",
    expenseType: "Expense",
    amount: 20,
  },
  {
    id: "tx2",
    time: "12-06-25 ",
    category: "Salary",
    expenseType: "Income",
    amount: 30,
  },
  {
    id: "tx3",
    time: "12-06-25 ",
    category: "Travel",
    expenseType: "Expense",
    amount: 50,
  },
];
const Home = () => {
  const [transactions, setTransactions] =
    useState<Transaction[]>(dummyTransactions);

  const totalIncome = transactions.reduce(
    (prev, transaction) =>
      transaction.expenseType === "Income" ? prev + transaction.amount : prev,
    0
  );

  const totalExpense = transactions.reduce(
    (prev, transaction) =>
      transaction.expenseType === "Expense" ? prev + transaction.amount : prev,
    0
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex w-full h-full p-5">
        <Header totalIncome={totalIncome} expenses={totalExpense} />
        <AddExpense setTransactions={setTransactions} />
        <TransactionsList transactions={transactions} />
      </View>
    </SafeAreaView>
  );
};
export default Home;
