import { Transaction } from "@/types";
import { Text, View } from "react-native";

export const TransactionCard = ({
  transaction,
}: {
  transaction: Transaction;
}) => {
  const { time, category, expenseType, amount } = transaction;
  return (
    <View className="flex-row w-full justify-evenly h-10 border-b border-dashed items-center">
      <Text>{time}</Text>
      <Text>{category}</Text>
      <Text>{expenseType}</Text>
      <Text>
        {expenseType === "Income" ? "+" : "-"} {amount}
      </Text>
    </View>
  );
};
