import { useContext } from 'react';
import { ThemeContext } from '../utils/themeContext';

export function useTheme() {
  return useContext(ThemeContext);
}
