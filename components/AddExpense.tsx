import { CATEGORIES, EXPENSE_TYPES } from "@/constants/Constants";
import { Transaction } from "@/types";
import { useRef, useState } from "react";
import { Button, TextInput, View } from "react-native";
import { DropDown } from "./DropDown";

export const AddExpense = ({
  setTransactions,
}: {
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
}) => {
  const [amount, setAmount] = useState<number>(0);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const inputRef = useRef<TextInput>(null);
  const [selectedExpenseType, setSelectedExpenseType] = useState<string | null>(
    null
  );

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
  };
  const handleExpenseTypeSelect = (expenseType: string) => {
    setSelectedExpenseType(expenseType);
  };

  const handleAmountChange = (amount: string) => {
    setAmount(Number(amount));
  };
  console.log("Hi");
  const handleAddExpense = () => {
    if (!canAddExpense) return;

    setTransactions((prev) => {
      return [
        ...prev,
        {
          id: prev[prev.length - 1].id + 1,
          time: new Date().toLocaleDateString(),
          category: selectedCategory,
          expenseType: selectedExpenseType,
          amount: amount,
        },
      ];
    });
    // Reset inputs
    setAmount(0);
    inputRef.current?.clear();
    setSelectedCategory(null);
    setSelectedExpenseType(null);
  };
  const canAddExpense = amount && selectedCategory && selectedExpenseType;

  return (
    <View className="h-[30%] w-full border-b py-5">
      <View className="flex-row justify-evenly w-full gap-4 p-4">
        <TextInput
          ref={inputRef}
          className="flex-1 h-10 border-b-2 border-black"
          inputMode="numeric"
          onChangeText={handleAmountChange}
          placeholder="Enter Amount"
        />
      </View>
      <DropDown
        dropDownLabel="Select Category"
        options={CATEGORIES}
        selectedValue={selectedCategory}
        handleSelect={handleCategorySelect}
      />
      <DropDown
        dropDownLabel="Select Type"
        selectedValue={selectedExpenseType}
        options={EXPENSE_TYPES}
        handleSelect={handleExpenseTypeSelect}
      />
      <Button
        disabled={!canAddExpense}
        title="Add Expense"
        onPress={handleAddExpense}
      />
    </View>
  );
};
