import { useColorScheme } from 'react-native';
import { darkTheme, lightTheme } from './tokens';

export function useAppTheme() {
  const scheme = useColorScheme();
  return scheme === 'dark' ? darkTheme : lightTheme;
}
