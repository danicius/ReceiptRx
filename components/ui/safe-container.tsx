import { Dimensions, StyleSheet } from 'react-native';
import { SafeAreaView, SafeAreaViewProps } from 'react-native-safe-area-context';

// I want the app to have a consistent look and feel across all screens, so I will create a 
// SafeContainer component that will wrap all screens in the app. This component will use the SafeAreaView component from react-native-safe-area-context to ensure that the content is not hidden behind the notch or the home indicator on iOS devices. It will also allow me to set a default background color for all screens, which I can override on a per-screen basis if needed.
interface SafeContainerProps extends SafeAreaViewProps {
  children: React.ReactNode;
  backgroundColor?: string;
}

const { width: screenWidth } = Dimensions.get('window');

// Screen size categories
export const SCREEN_SIZES = {
  SMALL: screenWidth < 360,
  MEDIUM: screenWidth >= 360 && screenWidth < 768,
  LARGE: screenWidth >= 768,
};

export default function SafeContainer({
  children,
  backgroundColor,
  style,
  ...props
}: SafeContainerProps) {
    const defaultBackgroundColor = backgroundColor || '#d39742ff'; // Default background color
    
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: defaultBackgroundColor }, style]}
      {...props}
    >
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});