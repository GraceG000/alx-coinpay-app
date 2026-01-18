import { Text, TouchableOpacity } from "react-native";

interface Props {
  title: string;
  onPress?: () => void;
}

export default function PrimaryButton({ title, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-primary py-4 rounded-xl items-center"
    >
      <Text className="text-white font-semibold text-lg">
        {title}
      </Text>
    </TouchableOpacity>
  );
}
