import { Transaction } from "@/types";
import { FlatList, View } from "react-native";
import { TransactionCard } from "./TransactionCard";

const ItemSeperator = () => {
  return <View className="h-5" />;
};
const renderItem = ({ item }: { item: Transaction }) => {
  return <TransactionCard transaction={item} />;
};
export const TransactionsList = ({
  transactions,
}: {
  transactions: Transaction[];
}) => {
  return (
    <View className="h-[50%] p-5">
      <FlatList
        contentContainerClassName=""
        data={transactions}
        renderItem={renderItem}
        ItemSeparatorComponent={ItemSeperator}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};
