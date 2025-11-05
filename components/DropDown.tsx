import { Option } from "@/types";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

export const DropDown = ({
  dropDownLabel,
  selectedValue,
  options,
  handleSelect,
}: {
  dropDownLabel: string;
  selectedValue: string | null;
  options: Option[];
  handleSelect: (val: string) => void;
}) => {
  const [showOptions, setShowOptions] = useState(false);
  const handleDropDownToggle = () => {
    setShowOptions((prev) => !prev);
  };

  const handleOptionSelect = (value: string) => {
    handleSelect(value);
    handleDropDownToggle();
  };

  return (
    <View
      className={`flex-1 flex items-center  justify-center ${
        showOptions ? "z-20" : "z-0"
      }`}
    >
      <Pressable className="" onPress={handleDropDownToggle}>
        {selectedValue ? (
          <Text className="text-lg">{selectedValue}</Text>
        ) : (
          <Text>-- {dropDownLabel} --</Text>
        )}
      </Pressable>
      {showOptions && (
        <View className="w-full p-5 bg-gray-200">
          {options.map((category) => {
            const { id, value } = category;
            return (
              <Pressable
                key={id}
                className="h-8"
                onPress={() => handleOptionSelect(value)}
              >
                <Text className="text-md">{value}</Text>
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
};
