import { View, useColorScheme } from "react-native";
import { Colors } from "../constants/Colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ThemeView = ({ style, safe = false, ...props }) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;
  const inset = useSafeAreaInsets();

  if (!safe) {
    <View style={[{ backgroundColor: theme.background }, style]} {...props} />;
  }

  return (
    <View
      style={[
        {
          backgroundColor: theme.background,
          paddingTop: inset.top,
          paddingBottom: inset.bottom,
        },
        style,
      ]}
      {...props}
    />
  );
};

export default ThemeView;
