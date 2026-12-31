/**
 * DigitalDetox — Theme Entry Point
 */

import { colors } from './colors';
import { typography, fontFamilies, fontSizes, lineHeights, fontWeights } from './typography';
import { spacing, borderRadius, shadows } from './spacing';
import { reusableStyles } from './styles';

export const theme = {
  colors,
  typography,
  fontFamilies,
  fontSizes,
  lineHeights,
  fontWeights,
  spacing,
  borderRadius,
  shadows,
  styles: reusableStyles,
} as const;

export type Theme = typeof theme;

export {
  colors,
  typography,
  fontFamilies,
  fontSizes,
  lineHeights,
  fontWeights,
  spacing,
  borderRadius,
  shadows,
  reusableStyles,
};

export default theme;
