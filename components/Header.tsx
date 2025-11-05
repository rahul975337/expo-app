import { Text, View } from "react-native";

type HeaderProps = {
  totalIncome: number;
  expenses: number;
};
export const Header = ({ totalIncome, expenses }: HeaderProps) => {
  return (
    <View className="h-[20%] border-b justify-evenly">
      <Text>Balance: {totalIncome - expenses}</Text>
      <Text>Total Income: {totalIncome}</Text>
      <Text>Expenses: {expenses}</Text>
    </View>
  );
};
